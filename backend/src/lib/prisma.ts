import { AsyncLocalStorage } from "node:async_hooks";
import type { NextFunction, Request, Response } from "express";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../generated/prisma/client";

// Cloudflare Workers forbid reusing an I/O object (such as a database socket) across requests,
// so each request gets its own Prisma client. Controllers keep importing `prisma` as before;
// the proxy below resolves it to the client that belongs to the current request.
type ClientHolder = { client?: PrismaClient };

const requestScope = new AsyncLocalStorage<ClientHolder>();

const createPrismaClient = (): PrismaClient => {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }
  return new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });
};

const currentClient = (): PrismaClient => {
  const holder = requestScope.getStore();
  if (!holder) {
    throw new Error("Prisma was used outside of a request scope");
  }
  holder.client ??= createPrismaClient();
  return holder.client;
};

/** Express middleware: opens a request scope. The client is created lazily on first use. */
export const prismaRequestScope = (_req: Request, _res: Response, next: NextFunction): void => {
  requestScope.run({}, next);
};

/** Run code that needs the database outside Express (scripts, scheduled jobs). */
export const withPrisma = <T>(fn: () => Promise<T>): Promise<T> => requestScope.run({}, fn);

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, property) {
    const client = currentClient();
    const value = Reflect.get(client, property, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});

export default prisma;

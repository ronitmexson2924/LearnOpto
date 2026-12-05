import { AsyncLocalStorage } from "node:async_hooks";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

/**
 * On Cloudflare Workers a database connection cannot be shared between requests,
 * so every request gets its own PrismaClient (see `withRequestPrisma`). Controllers
 * keep importing `prisma` as before; the proxy below resolves to the client of the
 * request currently running.
 */
type Holder = { client?: PrismaClient };
const requestClient = new AsyncLocalStorage<Holder>();

export const createPrismaClient = (): PrismaClient => {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }
  const adapter = new PrismaPg({ connectionString, max: 1 });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
};

/** Runs `fn` with a request-scoped client that is created on first use. */
export const runWithPrisma = <T>(holder: Holder, fn: () => T): T => requestClient.run(holder, fn);

export const disconnectHolder = async (holder: Holder): Promise<void> => {
  const client = holder.client;
  holder.client = undefined;
  if (client) await client.$disconnect().catch(() => undefined);
};

const current = (): PrismaClient => {
  const holder = requestClient.getStore();
  if (!holder) {
    throw new Error("Prisma used outside of a request scope");
  }
  holder.client ??= createPrismaClient();
  return holder.client;
};

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = current();
    const value = Reflect.get(client, prop, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});

export default prisma;

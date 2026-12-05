/**
 * Work that should finish after the response is sent (analytics, emails).
 * Workers cancel un-awaited promises once the response is returned, so each task is
 * registered here and awaited by the request middleware before the DB client closes,
 * and handed to `ctx.waitUntil` when available.
 */
import { AsyncLocalStorage } from "node:async_hooks";

const pending = new AsyncLocalStorage<Promise<unknown>[]>();

export const runWithBackground = <T>(tasks: Promise<unknown>[], fn: () => T): T => pending.run(tasks, fn);

export const background = (task: Promise<unknown>, label = "background task"): void => {
  const guarded = task.catch((error) => console.error(`${label} failed:`, error));
  const tasks = pending.getStore();
  if (tasks) tasks.push(guarded);
};

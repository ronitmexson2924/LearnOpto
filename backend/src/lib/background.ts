import { waitUntil } from "cloudflare:workers";

/**
 * Run work after the response has been sent without it being cancelled.
 * Workers stop a request's pending promises once the response is returned unless they are
 * registered with waitUntil, so plain fire-and-forget calls (analytics, emails) would be lost.
 */
export const runInBackground = (label: string, work: Promise<unknown>): void => {
  const guarded = work.catch((error) => {
    console.error(`[background:${label}]`, error);
  });
  try {
    waitUntil(guarded);
  } catch {
    // Not inside a Worker request (e.g. a script); the promise still runs.
  }
};

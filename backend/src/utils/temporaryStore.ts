import prisma from "../lib/prisma";

/**
 * Single-use, expiring values (OAuth state, WebAuthn challenges) stored in Postgres,
 * because serverless instances do not share memory.
 */
export class TemporaryStore<T extends { userId?: string }> {
  constructor(private readonly purpose: string) {}

  async set(key: string, value: T, ttlMs: number): Promise<void> {
    const now = Date.now();
    await prisma.authChallenge.create({
      data: {
        key: `${this.purpose}:${key}`,
        purpose: this.purpose,
        userId: value.userId ?? null,
        data: value as object,
        expiresAt: new Date(now + ttlMs),
      },
    });
    // Opportunistic cleanup of expired rows (about 1 in 20 writes)
    if (Math.random() < 0.05) {
      await prisma.authChallenge.deleteMany({ where: { expiresAt: { lt: new Date(now) } } }).catch(() => undefined);
    }
  }

  async consume(key: string): Promise<T | null> {
    try {
      const row = await prisma.authChallenge.delete({ where: { key: `${this.purpose}:${key}` } });
      if (row.expiresAt.getTime() < Date.now()) return null;
      return (row.data as T) ?? null;
    } catch {
      return null; // not found or already used
    }
  }
}

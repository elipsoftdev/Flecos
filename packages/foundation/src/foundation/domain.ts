export class FoundationError extends Error {
  readonly status: number;
  readonly code: string;
  constructor(status: number, code: string) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

export type Command = { resourceId: string; units: number };
export type Actor = { id: string; role: string };

export function parseCommand(value: unknown): Command {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new FoundationError(400, "invalid_command");
  const v = value as Record<string, unknown>;
  if (Object.keys(v).some(k => !["resourceId", "units"].includes(k)) ||
      typeof v.resourceId !== "string" || !/^[A-Za-z0-9_-]{1,96}$/.test(v.resourceId) ||
      typeof v.units !== "number" || !Number.isSafeInteger(v.units) || v.units < 1 || v.units > 1_000_000) {
    throw new FoundationError(400, "invalid_command");
  }
  return { resourceId: v.resourceId, units: v.units };
}

export function validateKey(key: string | null): string {
  if (!key || !/^[A-Za-z0-9_-]{8,128}$/.test(key)) throw new FoundationError(400, "invalid_idempotency_key");
  return key;
}

export function authorizeResource(actor: Actor | null, ownerId: string): void {
  if (!actor) throw new FoundationError(401, "unauthenticated");
  if (actor.role !== "tester") throw new FoundationError(403, "forbidden");
  if (actor.id !== ownerId) throw new FoundationError(404, "resource_not_found");
}

export function reachesHalf(verifiedMinor: bigint, totalMinor: bigint): boolean {
  if (verifiedMinor < 0n || totalMinor <= 0n) throw new FoundationError(400, "invalid_amount");
  return verifiedMinor * 2n >= totalMinor;
}

export function retryDelayMs(attempt: number): number {
  if (!Number.isSafeInteger(attempt) || attempt < 1) throw new FoundationError(400, "invalid_attempt");
  return Math.min(60_000, 1000 * 2 ** Math.min(attempt - 1, 6));
}

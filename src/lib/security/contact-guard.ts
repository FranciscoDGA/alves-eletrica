import { createHash } from "crypto";

export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutos
export const RATE_LIMIT_MAX_REQUESTS = 5;
export const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutos
export const MIN_HUMAN_FILL_TIME_MS = 1500; // 1,5 segundo
export const MAX_PAYLOAD_BYTES = 16 * 1024; // 16 KB

const rateLimitStore = new Map<string, number[]>();
const recentSubmissionStore = new Map<string, number>();

function cleanupExpiredMap(store: Map<string, number>, windowMs: number, now: number) {
  if (store.size < 500) return;
  for (const [key, timestamp] of store.entries()) {
    if (now - timestamp >= windowMs) {
      store.delete(key);
    }
  }
}

function cleanupExpiredRateLimits(now: number) {
  if (rateLimitStore.size < 500) return;
  for (const [ip, timestamps] of rateLimitStore.entries()) {
    const valid = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
    if (valid.length === 0) {
      rateLimitStore.delete(ip);
    } else {
      rateLimitStore.set(ip, valid);
    }
  }
}

export function checkRateLimit(
  ip: string,
  now = Date.now()
): { limited: boolean; retryAfterSeconds: number } {
  cleanupExpiredRateLimits(now);
  const recent = (rateLimitStore.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000)
    );
    return { limited: true, retryAfterSeconds };
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  return { limited: false, retryAfterSeconds: 0 };
}

export function buildSubmissionFingerprint(params: {
  email: string;
  telefone: string;
  descricao: string;
  idempotencyKey?: string;
}): { contentHash: string; idempotencyHash: string | null } {
  const normalizedPhone = params.telefone.replace(/\D/g, "");
  const normalizedDesc = params.descricao.trim().toLowerCase().replace(/\s+/g, " ");
  const contentHash = createHash("sha256")
    .update(`${params.email.trim().toLowerCase()}|${normalizedPhone}|${normalizedDesc}`)
    .digest("hex");

  const idempotencyHash = params.idempotencyKey
    ? createHash("sha256").update(`idem:${params.idempotencyKey}`).digest("hex")
    : null;

  return { contentHash, idempotencyHash };
}

export function isDuplicateSubmission(
  hashes: { contentHash: string; idempotencyHash: string | null },
  now = Date.now()
): boolean {
  const keys = [hashes.contentHash, hashes.idempotencyHash].filter(
    (k): k is string => Boolean(k)
  );

  for (const key of keys) {
    const seenAt = recentSubmissionStore.get(key);
    if (seenAt !== undefined && now - seenAt < DUPLICATE_WINDOW_MS) {
      return true;
    }
  }
  return false;
}

export function markSubmissionRecorded(
  hashes: { contentHash: string; idempotencyHash: string | null },
  now = Date.now()
): void {
  cleanupExpiredMap(recentSubmissionStore, DUPLICATE_WINDOW_MS, now);
  recentSubmissionStore.set(hashes.contentHash, now);
  if (hashes.idempotencyHash) {
    recentSubmissionStore.set(hashes.idempotencyHash, now);
  }
}

export function isSuspiciousSpam(params: {
  website?: string;
  formStartedAt?: number;
  now?: number;
}): boolean {
  if (params.website && params.website.trim().length > 0) {
    return true;
  }
  if (typeof params.formStartedAt === "number") {
    const elapsed = (params.now ?? Date.now()) - params.formStartedAt;
    if (elapsed >= 0 && elapsed < MIN_HUMAN_FILL_TIME_MS) {
      return true;
    }
  }
  return false;
}

export function isAllowedOrigin(
  originHeader: string | null,
  hostHeader: string | null,
  secFetchSiteHeader?: string | null
): boolean {
  if (secFetchSiteHeader?.toLowerCase() === "cross-site") {
    return false;
  }
  if (!originHeader || !hostHeader) return true;
  try {
    const originHost = new URL(originHeader).host.toLowerCase();
    return originHost === hostHeader.toLowerCase();
  } catch {
    return false;
  }
}

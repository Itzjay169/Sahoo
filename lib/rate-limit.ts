interface RateLimitBucket {
  timestamps: number[];
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const buckets = new Map<string, RateLimitBucket>();

// In-memory sliding window limiter allowing 5 contact enquiries per 10 minutes per IP;
// prunes expired entries on each call so memory stays bounded without an external store.
export function checkRateLimit(
  identifier: string,
  now: number = Date.now(),
): RateLimitResult {
  const key = identifier.trim() || "unknown";
  const cutoff = now - WINDOW_MS;

  for (const [entryKey, bucket] of buckets) {
    const active = bucket.timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      buckets.delete(entryKey);
    } else if (active.length !== bucket.timestamps.length) {
      buckets.set(entryKey, { timestamps: active });
    }
  }

  const current = buckets.get(key)?.timestamps ?? [];

  if (current.length >= MAX_REQUESTS) {
    const oldestInWindow = current[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + WINDOW_MS - now) / 1000),
    );
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  current.push(now);
  buckets.set(key, { timestamps: current });

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS - current.length),
    retryAfterSeconds: 0,
  };
}

// Clears stored buckets between automated unit tests so rate-limit cases remain isolated.
export function resetRateLimitStore(): void {
  buckets.clear();
}

// Extracts the originating client IP from standard proxy headers without trusting arrays.
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip")?.trim() || "unknown";
}

type Bucket = { count: number; resetAt: number }

const globalStore = globalThis as typeof globalThis & {
  __rl?: Map<string, Bucket>
}
const store = globalStore.__rl ?? new Map<string, Bucket>()
globalStore.__rl = store

export interface RateLimitResult {
  ok: boolean
  remaining: number
  retryAfterMs: number
}

// Optional distributed limiter backed by Upstash Redis REST. When the env
// vars are absent, callers fall back to the in-memory limiter above.
export async function rateLimitAsync(
  key: string,
  limit: number,
  windowMs: number,
): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return rateLimit(key, limit, windowMs)

  try {
    const windowSec = Math.max(1, Math.ceil(windowMs / 1000))
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, windowSec],
      ]),
    })
    const data = (await res.json()) as Array<{ result: number }>
    const count = Number(data?.[0]?.result ?? 0)
    return {
      ok: count <= limit,
      remaining: Math.max(0, limit - count),
      retryAfterMs: count > limit ? windowSec * 1000 : 0,
    }
  } catch {
    return rateLimit(key, limit, windowMs)
  }
}

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now()
  const existing = store.get(key)

  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs })
    return { ok: true, remaining: limit - 1, retryAfterMs: 0 }
  }

  if (existing.count >= limit) {
    return { ok: false, remaining: 0, retryAfterMs: existing.resetAt - now }
  }

  existing.count += 1
  return { ok: true, remaining: limit - existing.count, retryAfterMs: 0 }
}
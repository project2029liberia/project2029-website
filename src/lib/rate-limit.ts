/**
 * Fixed-window limiter held in memory. Good for a single instance; on serverless or
 * multi-instance hosting back this with a shared store or the platform firewall.
 */
export function createRateLimiter(limit: number, windowMs: number, maxKeys = 5000) {
  const hits = new Map<string, { count: number; reset: number }>();
  return (key: string, now = Date.now()) => {
    let entry = hits.get(key);
    if (!entry || entry.reset <= now) {
      if (hits.size >= maxKeys) hits.clear();
      entry = { count: 0, reset: now + windowMs };
      hits.set(key, entry);
    }
    entry.count += 1;
    return entry.count <= limit;
  };
}

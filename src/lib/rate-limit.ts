interface RateLimitRecord {
  timestamps: number[];
}

const cache = new Map<string, RateLimitRecord>();

/**
 * Clean up old keys periodically
 */
setInterval(() => {
  const now = Date.now();
  cache.forEach((record, key) => {
    record.timestamps = record.timestamps.filter((ts) => now - ts < 60000);
    if (record.timestamps.length === 0) {
      cache.delete(key);
    }
  });
}, 60000);

/**
 * Check if the given identifier (IP / phone / user) has exceeded maximum allowed requests in the time window
 */
export function checkRateLimit(
  identifier: string,
  limit: number = 10,
  windowMs: number = 60000
): { success: boolean; remaining: number } {
  const now = Date.now();
  const record = cache.get(identifier) || { timestamps: [] };

  // Filter timestamps within window
  record.timestamps = record.timestamps.filter((ts) => now - ts < windowMs);

  if (record.timestamps.length >= limit) {
    return { success: false, remaining: 0 };
  }

  record.timestamps.push(now);
  cache.set(identifier, record);

  return {
    success: true,
    remaining: limit - record.timestamps.length,
  };
}

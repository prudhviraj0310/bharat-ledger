import Redis from "ioredis";

let redis: Redis | null = null;

export function getRedis() {
  if (!process.env.REDIS_URL) return null;
  if (!redis) {
    redis = new Redis(process.env.REDIS_URL, {
      maxRetriesPerRequest: 2,
      lazyConnect: true
    });
  }
  return redis;
}

export async function cacheJson<T>(key: string, ttlSeconds: number, loader: () => Promise<T>) {
  const client = getRedis();
  if (!client) return loader();

  await client.connect().catch(() => undefined);
  const cached = await client.get(key).catch(() => null);
  if (cached) return JSON.parse(cached) as T;

  const value = await loader();
  await client.set(key, JSON.stringify(value), "EX", ttlSeconds).catch(() => undefined);
  return value;
}

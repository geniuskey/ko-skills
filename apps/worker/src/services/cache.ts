import type { Env } from '../types';

const DEFAULT_TTL = 300; // 5 minutes

export async function getFromCache<T>(env: Env, key: string): Promise<T | null> {
  try {
    const cached = await env.CACHE.get(key, 'json');
    return cached as T | null;
  } catch {
    return null;
  }
}

export async function setCache<T>(
  env: Env,
  key: string,
  value: T,
  ttl: number = DEFAULT_TTL
): Promise<void> {
  try {
    await env.CACHE.put(key, JSON.stringify(value), {
      expirationTtl: ttl,
    });
  } catch (error) {
    console.error('Cache set error:', error);
  }
}

export async function invalidateCache(env: Env, key: string): Promise<void> {
  try {
    await env.CACHE.delete(key);
  } catch (error) {
    console.error('Cache invalidate error:', error);
  }
}

export function buildCacheKey(prefix: string, params: Record<string, unknown>): string {
  const sortedParams = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${String(v)}`)
    .join('&');
  return `${prefix}:${sortedParams}`;
}

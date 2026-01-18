export interface Env {
  DB: D1Database;
  CACHE: KVNamespace;
  SKILLSMP_API_KEY: string;
  SKILLSMP_API_URL: string;
  ENVIRONMENT: string;
}

export interface CacheConfig {
  ttl: number; // seconds
  key: string;
}

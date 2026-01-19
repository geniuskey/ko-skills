export interface Env {
  DB: D1Database;
  CACHE: KVNamespace;
  GITHUB_TOKEN?: string;
  ADMIN_API_KEY?: string;
  ADMIN_PASSWORD?: string;
  ANTHROPIC_API_KEY?: string;
  ENVIRONMENT: string;
}

export interface CacheConfig {
  ttl: number; // seconds
  key: string;
}

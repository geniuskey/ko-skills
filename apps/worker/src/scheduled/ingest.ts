import type { Env } from '../types';
import { syncSkillMetadata } from '../services/ingestion';

export async function handleScheduled(
  _event: ScheduledEvent,
  env: Env,
  ctx: ExecutionContext
): Promise<void> {
  ctx.waitUntil(
    (async () => {
      try {
        // Sync only metadata (stars, quality_score) - preserves Korean content
        const result = await syncSkillMetadata(env);
        console.log('Scheduled metadata sync completed:', result);
      } catch (error) {
        console.error('Scheduled metadata sync failed:', error);
      }
    })()
  );
}

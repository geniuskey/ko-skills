import type { Env } from '../types';
import { ingestSkills } from '../services/ingestion';

export async function handleScheduled(
  _event: ScheduledEvent,
  env: Env,
  ctx: ExecutionContext
): Promise<void> {
  ctx.waitUntil(
    (async () => {
      try {
        const result = await ingestSkills(env);
        console.log('Scheduled ingestion completed:', result);
      } catch (error) {
        console.error('Scheduled ingestion failed:', error);
      }
    })()
  );
}

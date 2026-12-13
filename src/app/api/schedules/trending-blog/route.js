import { handleSchedule } from '@vercel/schedules';
import { runTrendingBlogPipeline } from '@/lib/auto-blog';

export const maxDuration = 60;

export const POST = handleSchedule(async (metadata) => {
  console.log(
    `[Schedule] Running ${metadata.name} (executionId=${metadata.executionId}, scheduledAt=${metadata.scheduledAt.toISOString()})`
  );

  const result = await runTrendingBlogPipeline({
    executionId: metadata.executionId,
    scheduleName: metadata.name,
  });

  if (result.skipped) {
    console.log(`[Schedule] Skipped duplicate execution ${metadata.executionId}`);
    return;
  }

  console.log(
    `[Schedule] Published trending blog "${result.blog.title}" (/guides/${result.blog.slug}) for keyword "${result.selectedKeyword}"`
  );
});

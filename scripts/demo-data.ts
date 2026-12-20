import { emptyState, repositoryMode, state } from "../src/lib/server/context";
import { RedisRepository, withRepository } from "../src/lib/server/redis";
import { resetDemoRepository } from "../src/lib/server/repo";

async function run() {
  const [action, namespace] = process.argv.slice(2);
  if (repositoryMode() !== "redis" || process.env.NEXT_PUBLIC_DEMO_MODE !== "true") {
    throw new Error("Requires explicit Redis demo mode");
  }
  if (action === "seed") {
    const created = await new RedisRepository().seed();
    await withRepository(async () => undefined);
    console.log(created ? "Seeded a fresh demo with the configured lifetime." : "Verified existing demo. No changes.");
    return;
  }
  if (action !== "reset" || !namespace || namespace !== process.env.DEMO_NAMESPACE) {
    throw new Error("Specify the exact isolated demo namespace to reset");
  }
  await withRepository(async () => {
    await resetDemoRepository();
    Object.assign(state(), emptyState());
  }, true);
  console.log("Cleared orders, study, sessions and counters. Restored seed menu and store.");
}
run().catch(() => {
  console.error("Demo operation failed. Check Redis settings, demo mode, seed and namespace. Export before resetting.");
  process.exitCode = 1;
});

import { defineConfig } from 'vitest/config';

// Vitest 3: cap the worker pool so ~10 agents running tests at once cannot
// saturate the machine; override with VITEST_MAX_WORKERS. CI keeps the default.
const maxWorkers = process.env.CI ? undefined : Number(process.env.VITEST_MAX_WORKERS) || 3;

export default defineConfig({
  test: {
    poolOptions: {
      forks: { maxForks: maxWorkers },
      threads: { maxThreads: maxWorkers },
    },
  },
});

import { defineConfig } from 'vitest/config';

// Vitest 3: limit each local run to a few workers, since many agents may run
// tests at once; VITEST_MAX_WORKERS (positive integer) overrides. CI keeps the
// default. There is no vite.config, so nothing else is shadowed by this file.
const isCI = !!process.env.CI && !['0', 'false'].includes(process.env.CI.toLowerCase());
const envWorkers = Number.parseInt(process.env.VITEST_MAX_WORKERS ?? '', 10);
const maxWorkers = envWorkers > 0 ? envWorkers : 3;

export default defineConfig({
  test: isCI
    ? {}
    : {
        poolOptions: {
          forks: { maxForks: maxWorkers },
          threads: { maxThreads: maxWorkers },
        },
      },
});

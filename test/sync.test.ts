import { describe, expect, it, vi } from 'vitest';
import { SCHEMA_VERSION } from '../shared/schema';
import * as aggregateMod from '../worker/aggregate';
import * as githubMod from '../worker/github';
import { DATASET_KEY, META_KEY, runSync } from '../worker/sync';

describe('runSync privacy failure gate', () => {
  it('stores only a generic error and violation count in META_KEY without leaking raw tokens', async () => {
    const kvStore = new Map<string, string>();
    const env = {
      GITHUB_TOKEN: 'fake-token',
      PORTFOLIO_KV: {
        get: vi.fn(async (key: string) => {
          const val = kvStore.get(key);
          return val ? JSON.parse(val) : null;
        }),
        put: vi.fn(async (key: string, value: string) => {
          kvStore.set(key, value);
        }),
      },
    } as unknown as Env;

    vi.spyOn(githubMod, 'graphql').mockResolvedValue({
      user: { y1: null, y2: null },
      rateLimit: { remaining: 4000 },
    } as never);
    vi.spyOn(aggregateMod, 'aggregate').mockReturnValue({
      schemaVersion: SCHEMA_VERSION,
      generatedAt: '2026-12-24T00:00:00Z',
      window: { from: '2024-12-24', to: '2026-12-24' },
      totals: {
        contributions: 1,
        prsAuthored: 1,
        prsMerged: 1,
        issues: 0,
        reviews: 0,
        reposContributed: 1,
      },
      years: [],
      streaks: { longest: 1, current: 1 },
      calendar: [],
      weekdayByMonth: [],
      monthLabels: [],
      monthlyTotals: [],
      orgs: [
        {
          login: 'smart-compost',
          displayName: 'Smart Compost',
          narrative: 'Mentions fake-owner/secret-project by mistake.',
          accent: '#22c55e',
          prCount: 1,
          repoCount: 1,
          topRepos: [],
        },
      ],
      languages: [],
      openSource: [],
    });
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    await expect(runSync(env)).rejects.toThrow(/sanitize refused to publish \(1 violation\(s\)\)/);

    expect(kvStore.has(DATASET_KEY)).toBe(false);
    const metaRaw = kvStore.get(META_KEY);
    expect(metaRaw).toBeDefined();
    expect(metaRaw).not.toContain('fake-owner/secret-project');
    const meta = JSON.parse(metaRaw!);
    expect(meta.violations).toBe(1);
    expect(meta.lastError).toBe('sanitize refused to publish (1 violation(s))');

    errSpy.mockRestore();
    vi.restoreAllMocks();
  });
});

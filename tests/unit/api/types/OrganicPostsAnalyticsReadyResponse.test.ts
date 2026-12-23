import { describe, it, expect } from 'vitest';
import {
  organicPostsAnalyticsReadyResponse,
  organicPostsAnalyticsReadyResponseRequest,
  organicPostsAnalyticsReadyResponseResponse,
} from '../../../../src/api/types/OrganicPostsAnalyticsReadyResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OrganicPostsAnalyticsReadyResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      backfillPending: false,
      data: [
        {
          avgWatchTimeMs: 0,
          clicks: 0,
          comments: 0,
          completionRate: 0,
          connectionId: 'test-value',
          deltaSeq: 0,
          granularity: 'day',
          impressions: 0,
          isFinalized: true,
          likes: 0,
          organizationId: 'test-value',
          platform: 'linkedin',
          platformPostId: 'test-value',
          postId: 'test-value',
          profileId: 'test-value',
          quotes: 0,
          reach: 0,
          saves: 0,
          scope: 'organic',
          shares: 0,
          snapshotDate: 'test-value',
          syncedAt: 'test-value',
          views: 0,
          watchTimeMs: 0,
        },
      ],
      pagination: { hasMore: true, nextCursor: 'test-value' },
      strictSeparationInvariant: 'organic_and_paid_never_blended',
    } as never;
    const wire = organicPostsAnalyticsReadyResponseRequest.parse(value);
    const roundTripped = organicPostsAnalyticsReadyResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

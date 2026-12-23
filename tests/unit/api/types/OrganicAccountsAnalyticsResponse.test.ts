import { describe, it, expect } from 'vitest';
import {
  organicAccountsAnalyticsResponse,
  organicAccountsAnalyticsResponseRequest,
  organicAccountsAnalyticsResponseResponse,
} from '../../../../src/api/types/OrganicAccountsAnalyticsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OrganicAccountsAnalyticsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: [
        {
          connectionId: 'test-value',
          deltaSeq: 0,
          followersCount: 0,
          followersDelta: -9007199254740991,
          impressions: 0,
          isFinalized: true,
          organizationId: 'test-value',
          platform: 'linkedin',
          profileId: 'test-value',
          profileViews: 0,
          reach: 0,
          scope: 'organic',
          snapshotDate: 'test-value',
          syncedAt: 'test-value',
          views: 0,
          websiteClicks: 0,
        },
      ],
      pagination: { hasMore: true, nextCursor: 'test-value' },
      strictSeparationInvariant: 'organic_and_paid_never_blended',
    } as never;
    const wire = organicAccountsAnalyticsResponseRequest.parse(value);
    const roundTripped = organicAccountsAnalyticsResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

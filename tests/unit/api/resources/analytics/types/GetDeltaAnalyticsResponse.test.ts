import { describe, it, expect } from 'vitest';
import {
  getDeltaAnalyticsResponse,
  getDeltaAnalyticsResponseRequest,
  getDeltaAnalyticsResponseResponse,
} from '../../../../../../src/api/resources/analytics/types/GetDeltaAnalyticsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetDeltaAnalyticsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: {
        cursor: 'test-value',
        hasMore: true,
        nextCursor: 'test-value',
        organicAccounts: [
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
        organicPosts: [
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
        paidAds: [
          {
            adAccountId: 'test-value',
            adId: 'test-value',
            adSetId: 'test-value',
            attributionWindow: '1d_view_7d_click',
            campaignId: 'test-value',
            clicks: 0,
            conversionAction: 'test-value',
            conversionValueMinorUnits: 0,
            conversions: 0,
            cpcMinorUnits: 0,
            cpmMinorUnits: 0,
            ctr: 0,
            currency: 'test-value',
            day: 'test-value',
            deltaSeq: 0,
            impressions: 0,
            isFinalized: true,
            linkedPostId: 'test-value',
            nativeBoostPostRef: 'test-value',
            network: 'meta',
            organizationId: 'test-value',
            profileId: 'test-value',
            reach: 0,
            roas: 0,
            scope: 'paid',
            spendMinorUnits: 0,
            syncedAt: 'test-value',
          },
        ],
        paidAdsIncluded: true,
        strictSeparationInvariant: 'organic_and_paid_never_blended',
      },
    } as never;
    const wire = getDeltaAnalyticsResponseRequest.parse(value);
    const roundTripped = getDeltaAnalyticsResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

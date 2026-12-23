import { describe, it, expect } from 'vitest';
import {
  paidAdsAnalyticsResponse,
  paidAdsAnalyticsResponseRequest,
  paidAdsAnalyticsResponseResponse,
} from '../../../../src/api/types/PaidAdsAnalyticsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PaidAdsAnalyticsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: [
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
      pagination: { hasMore: true, nextCursor: 'test-value' },
      strictSeparationInvariant: 'organic_and_paid_never_blended',
    } as never;
    const wire = paidAdsAnalyticsResponseRequest.parse(value);
    const roundTripped = paidAdsAnalyticsResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

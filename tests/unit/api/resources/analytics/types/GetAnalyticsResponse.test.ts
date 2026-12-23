import { describe, it, expect } from 'vitest';
import {
  getAnalyticsResponse,
  getAnalyticsResponseRequest,
  getAnalyticsResponseResponse,
} from '../../../../../../src/api/resources/analytics/types/GetAnalyticsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetAnalyticsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      organicPosts: {
        key: {
          comments: 0,
          impressions: 0,
          likes: 0,
          platform: 'linkedin',
          postId: 'test-value',
          saves: 0,
          shares: 0,
          socialAccountId: 'test-value',
          source: 'peal',
          syncedAt: 'test-value',
          views: 0,
        },
      },
      paidCampaigns: {
        key: {
          adAccountId: 'test-value',
          attributionWindow: '1d_view_7d_click',
          campaignId: 'test-value',
          clicks: 0,
          conversionAction: 'test-value',
          conversions: 0,
          currency: 'test-value',
          impressions: 0,
          linkedPostId: 'test-value',
          network: 'meta',
          spendCents: 0,
        },
      },
    } as never;
    const wire = getAnalyticsResponseRequest.parse(value);
    const roundTripped = getAnalyticsResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

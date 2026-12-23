import { describe, it, expect } from 'vitest';
import {
  adPerformanceRow,
  adPerformanceRowRequest,
  adPerformanceRowResponse,
} from '../../../../src/api/types/AdPerformanceRow';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AdPerformanceRow', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = adPerformanceRowRequest.parse(value);
    const roundTripped = adPerformanceRowResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null linkedPostId', () => {
    const value = {
      adAccountId: 'test-value',
      attributionWindow: '1d_view_7d_click',
      campaignId: 'test-value',
      clicks: 0,
      conversionAction: 'test-value',
      conversions: 0,
      currency: 'test-value',
      impressions: 0,
      linkedPostId: null,
      network: 'meta',
      spendCents: 0,
    } as never;
    const wire = adPerformanceRowRequest.parse(value);
    const roundTripped = adPerformanceRowResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

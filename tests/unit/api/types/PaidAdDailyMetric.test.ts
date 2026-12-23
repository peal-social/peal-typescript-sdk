import { describe, it, expect } from 'vitest';
import {
  paidAdDailyMetric,
  paidAdDailyMetricRequest,
  paidAdDailyMetricResponse,
} from '../../../../src/api/types/PaidAdDailyMetric';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PaidAdDailyMetric', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null adId', () => {
    const value = {
      adAccountId: 'test-value',
      adId: null,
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
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null adSetId', () => {
    const value = {
      adAccountId: 'test-value',
      adId: 'test-value',
      adSetId: null,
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
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null conversionValueMinorUnits', () => {
    const value = {
      adAccountId: 'test-value',
      adId: 'test-value',
      adSetId: 'test-value',
      attributionWindow: '1d_view_7d_click',
      campaignId: 'test-value',
      clicks: 0,
      conversionAction: 'test-value',
      conversionValueMinorUnits: null,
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
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null cpcMinorUnits', () => {
    const value = {
      adAccountId: 'test-value',
      adId: 'test-value',
      adSetId: 'test-value',
      attributionWindow: '1d_view_7d_click',
      campaignId: 'test-value',
      clicks: 0,
      conversionAction: 'test-value',
      conversionValueMinorUnits: 0,
      conversions: 0,
      cpcMinorUnits: null,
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
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null cpmMinorUnits', () => {
    const value = {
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
      cpmMinorUnits: null,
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
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null ctr', () => {
    const value = {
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
      ctr: null,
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
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deltaSeq', () => {
    const value = {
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
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null linkedPostId', () => {
    const value = {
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
      linkedPostId: null,
      nativeBoostPostRef: 'test-value',
      network: 'meta',
      organizationId: 'test-value',
      profileId: 'test-value',
      reach: 0,
      roas: 0,
      scope: 'paid',
      spendMinorUnits: 0,
      syncedAt: 'test-value',
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null nativeBoostPostRef', () => {
    const value = {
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
      nativeBoostPostRef: null,
      network: 'meta',
      organizationId: 'test-value',
      profileId: 'test-value',
      reach: 0,
      roas: 0,
      scope: 'paid',
      spendMinorUnits: 0,
      syncedAt: 'test-value',
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null profileId', () => {
    const value = {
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
      profileId: null,
      reach: 0,
      roas: 0,
      scope: 'paid',
      spendMinorUnits: 0,
      syncedAt: 'test-value',
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null reach', () => {
    const value = {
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
      reach: null,
      roas: 0,
      scope: 'paid',
      spendMinorUnits: 0,
      syncedAt: 'test-value',
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null roas', () => {
    const value = {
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
      roas: null,
      scope: 'paid',
      spendMinorUnits: 0,
      syncedAt: 'test-value',
    } as never;
    const wire = paidAdDailyMetricRequest.parse(value);
    const roundTripped = paidAdDailyMetricResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

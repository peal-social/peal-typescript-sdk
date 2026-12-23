import { describe, it, expect } from 'vitest';
import {
  adSpendCeiling,
  adSpendCeilingRequest,
  adSpendCeilingResponse,
} from '../../../../src/api/types/AdSpendCeiling';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AdSpendCeiling', () => {
  it('round-trips fully populated', () => {
    const value = {
      currency: 'test-value',
      dailyBudgetCapCents: 0,
      learningPhaseWarnDeltaPct: 1,
      max24hBudgetDeltaPct: 1,
      maxCampaignsCreatedPer24h: 0,
      monthlySpendCeilingCents: 0,
    } as never;
    const wire = adSpendCeilingRequest.parse(value);
    const roundTripped = adSpendCeilingResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit learningPhaseWarnDeltaPct', () => {
    const value = {
      currency: 'test-value',
      dailyBudgetCapCents: 0,
      max24hBudgetDeltaPct: 1,
      maxCampaignsCreatedPer24h: 0,
      monthlySpendCeilingCents: 0,
    } as never;
    const wire = adSpendCeilingRequest.parse(value);
    const roundTripped = adSpendCeilingResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit max24hBudgetDeltaPct', () => {
    const value = {
      currency: 'test-value',
      dailyBudgetCapCents: 0,
      learningPhaseWarnDeltaPct: 1,
      maxCampaignsCreatedPer24h: 0,
      monthlySpendCeilingCents: 0,
    } as never;
    const wire = adSpendCeilingRequest.parse(value);
    const roundTripped = adSpendCeilingResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxCampaignsCreatedPer24h', () => {
    const value = {
      currency: 'test-value',
      dailyBudgetCapCents: 0,
      learningPhaseWarnDeltaPct: 1,
      max24hBudgetDeltaPct: 1,
      monthlySpendCeilingCents: 0,
    } as never;
    const wire = adSpendCeilingRequest.parse(value);
    const roundTripped = adSpendCeilingResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

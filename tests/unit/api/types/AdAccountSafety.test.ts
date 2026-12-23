import { describe, it, expect } from 'vitest';
import {
  adAccountSafety,
  adAccountSafetyRequest,
  adAccountSafetyResponse,
} from '../../../../src/api/types/AdAccountSafety';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AdAccountSafety', () => {
  it('round-trips fully populated', () => {
    const value = {
      adAccountId: 'test-value',
      currency: 'test-value',
      dailyBudgetCapMinorUnits: -9007199254740991,
      enableWrites: true,
      learningPhaseWarnDeltaPct: -9007199254740991,
      max24hBudgetDeltaPct: -9007199254740991,
      maxCampaignsCreatedPer24h: -9007199254740991,
      monthlySpendCeilingMinorUnits: -9007199254740991,
      status: 'connectedReadOnly',
    } as never;
    const wire = adAccountSafetyRequest.parse(value);
    const roundTripped = adAccountSafetyResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

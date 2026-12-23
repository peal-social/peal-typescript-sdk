import { describe, it, expect } from 'vitest';
import {
  proposeChangeSheetRequest,
  proposeChangeSheetRequestRequest,
  proposeChangeSheetRequestResponse,
} from '../../../../../../src/api/resources/ads/types/ProposeChangeSheetRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProposeChangeSheetRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      adAccountId: 'test-value',
      currency: 'test-value',
      currentDailyBudgetMinorUnits: 0,
      currentValue: 'test-value',
      field: 'test-value',
      kind: 'pauseCampaign',
      network: 'meta',
      proposedDailyBudgetMinorUnits: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      targetRef: 'test-value',
    } as never;
    const wire = proposeChangeSheetRequestRequest.parse(value);
    const roundTripped = proposeChangeSheetRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit currentDailyBudgetMinorUnits', () => {
    const value = {
      adAccountId: 'test-value',
      currency: 'test-value',
      currentValue: 'test-value',
      field: 'test-value',
      kind: 'pauseCampaign',
      network: 'meta',
      proposedDailyBudgetMinorUnits: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      targetRef: 'test-value',
    } as never;
    const wire = proposeChangeSheetRequestRequest.parse(value);
    const roundTripped = proposeChangeSheetRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit proposedDailyBudgetMinorUnits', () => {
    const value = {
      adAccountId: 'test-value',
      currency: 'test-value',
      currentDailyBudgetMinorUnits: 0,
      currentValue: 'test-value',
      field: 'test-value',
      kind: 'pauseCampaign',
      network: 'meta',
      proposedValue: 'test-value',
      rationale: 'test-value',
      targetRef: 'test-value',
    } as never;
    const wire = proposeChangeSheetRequestRequest.parse(value);
    const roundTripped = proposeChangeSheetRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

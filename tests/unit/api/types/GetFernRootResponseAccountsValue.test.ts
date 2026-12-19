import { describe, it, expect } from 'vitest';
import {
  getFernRootResponseAccountsValue,
  getFernRootResponseAccountsValueRequest,
  getFernRootResponseAccountsValueResponse,
} from '../../../../src/api/types/GetFernRootResponseAccountsValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetFernRootResponseAccountsValue', () => {
  it('round-trips fully populated', () => {
    const value = {
      ceiling: { currency: 'USD', dailyBudgetCapCents: 0, monthlySpendCeilingCents: 0 },
      committedDailyBudgetCents: 0,
      currentMonthSpendCents: 0,
      displayName: 'test-value',
      network: 'meta',
      status: 'connectedReadOnly',
    } as never;
    const wire = getFernRootResponseAccountsValueRequest.parse(value);
    const roundTripped = getFernRootResponseAccountsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit committedDailyBudgetCents', () => {
    const value = {
      ceiling: { currency: 'USD', dailyBudgetCapCents: 0, monthlySpendCeilingCents: 0 },
      currentMonthSpendCents: 0,
      displayName: 'test-value',
      network: 'meta',
      status: 'connectedReadOnly',
    } as never;
    const wire = getFernRootResponseAccountsValueRequest.parse(value);
    const roundTripped = getFernRootResponseAccountsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  getEntitlementsFernRootResponse,
  getEntitlementsFernRootResponseRequest,
  getEntitlementsFernRootResponseResponse,
} from '../../../../src/api/types/GetEntitlementsFernRootResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetEntitlementsFernRootResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      billingEnabled: true,
      byoXAppConfigured: true,
      cancelAtPeriodEnd: true,
      closed: true,
      hasPaymentMethod: true,
      tier: 'free',
      xBillingMode: 'includedAllowance',
      xMonthSpendCents: 0,
      xMonthlyCapCents: 0,
      xStandardPostsUsed: 0,
    } as never;
    const wire = getEntitlementsFernRootResponseRequest.parse(value);
    const roundTripped = getEntitlementsFernRootResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit byoXAppConfigured', () => {
    const value = {
      billingEnabled: true,
      cancelAtPeriodEnd: true,
      closed: true,
      hasPaymentMethod: true,
      tier: 'free',
      xBillingMode: 'includedAllowance',
      xMonthSpendCents: 0,
      xMonthlyCapCents: 0,
      xStandardPostsUsed: 0,
    } as never;
    const wire = getEntitlementsFernRootResponseRequest.parse(value);
    const roundTripped = getEntitlementsFernRootResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  getEntitlementsBillingResponse,
  getEntitlementsBillingResponseRequest,
  getEntitlementsBillingResponseResponse,
} from '../../../../../../src/api/resources/billing/types/GetEntitlementsBillingResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetEntitlementsBillingResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      billingEnabled: true,
      byoXAppConfigured: true,
      cancelAtPeriodEnd: true,
      closed: true,
      hasPaymentMethod: true,
      tier: 'free',
      usageMonth: 'test-value',
      xBillingMode: 'includedAllowance',
      xMonthSpendCents: 0,
      xMonthlyCapCents: 0,
      xStandardPostsUsed: 0,
    } as never;
    const wire = getEntitlementsBillingResponseRequest.parse(value);
    const roundTripped = getEntitlementsBillingResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit byoXAppConfigured', () => {
    const value = {
      billingEnabled: true,
      cancelAtPeriodEnd: true,
      closed: true,
      hasPaymentMethod: true,
      tier: 'free',
      usageMonth: 'test-value',
      xBillingMode: 'includedAllowance',
      xMonthSpendCents: 0,
      xMonthlyCapCents: 0,
      xStandardPostsUsed: 0,
    } as never;
    const wire = getEntitlementsBillingResponseRequest.parse(value);
    const roundTripped = getEntitlementsBillingResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usageMonth', () => {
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
    const wire = getEntitlementsBillingResponseRequest.parse(value);
    const roundTripped = getEntitlementsBillingResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

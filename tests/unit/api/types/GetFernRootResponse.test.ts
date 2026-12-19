import { describe, it, expect } from 'vitest';
import {
  getFernRootResponse,
  getFernRootResponseRequest,
  getFernRootResponseResponse,
} from '../../../../src/api/types/GetFernRootResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetFernRootResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      accounts: {
        key: {
          ceiling: { currency: 'USD', dailyBudgetCapCents: 0, monthlySpendCeilingCents: 0 },
          committedDailyBudgetCents: 0,
          currentMonthSpendCents: 0,
          displayName: 'test-value',
          network: 'meta',
          status: 'connectedReadOnly',
        },
      },
      proposals: {
        key: {
          adAccountId: 'test-value',
          currentValue: 'test-value',
          estimatedDailySpendDeltaCents: -9007199254740991,
          field: 'test-value',
          kind: 'pauseCampaign',
          liveVerifiedValue: 'test-value',
          network: 'meta',
          previousValueSnapshot: 'test-value',
          proposedDailyBudgetCents: 0,
          proposedValue: 'test-value',
          rationale: 'test-value',
          status: 'pendingApproval',
          targetRef: 'test-value',
        },
      },
    } as never;
    const wire = getFernRootResponseRequest.parse(value);
    const roundTripped = getFernRootResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

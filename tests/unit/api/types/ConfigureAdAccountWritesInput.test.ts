import { describe, it, expect } from 'vitest';
import {
  configureAdAccountWritesInput,
  configureAdAccountWritesInputRequest,
  configureAdAccountWritesInputResponse,
} from '../../../../src/api/types/ConfigureAdAccountWritesInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConfigureAdAccountWritesInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      adAccountId: 'test-value',
      currency: 'test-value',
      dailyBudgetCapCents: 0,
      enableWrites: true,
      monthlySpendCeilingCents: 0,
      workspaceId: 'test-value',
    } as never;
    const wire = configureAdAccountWritesInputRequest.parse(value);
    const roundTripped = configureAdAccountWritesInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit currency', () => {
    const value = {
      adAccountId: 'test-value',
      dailyBudgetCapCents: 0,
      enableWrites: true,
      monthlySpendCeilingCents: 0,
      workspaceId: 'test-value',
    } as never;
    const wire = configureAdAccountWritesInputRequest.parse(value);
    const roundTripped = configureAdAccountWritesInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  connectAdAccountInput,
  connectAdAccountInputRequest,
  connectAdAccountInputResponse,
} from '../../../../src/api/types/ConnectAdAccountInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConnectAdAccountInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      adAccountId: 'test-value',
      currency: 'test-value',
      defaultAttributionWindow: '1d_view_7d_click',
      displayName: 'test-value',
      externalAccountId: 'test-value',
      network: 'meta',
      vaultRef: 'test-value',
      workspaceId: 'test-value',
    } as never;
    const wire = connectAdAccountInputRequest.parse(value);
    const roundTripped = connectAdAccountInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit currency', () => {
    const value = {
      adAccountId: 'test-value',
      defaultAttributionWindow: '1d_view_7d_click',
      displayName: 'test-value',
      externalAccountId: 'test-value',
      network: 'meta',
      vaultRef: 'test-value',
      workspaceId: 'test-value',
    } as never;
    const wire = connectAdAccountInputRequest.parse(value);
    const roundTripped = connectAdAccountInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

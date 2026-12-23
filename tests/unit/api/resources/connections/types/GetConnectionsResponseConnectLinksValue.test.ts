import { describe, it, expect } from 'vitest';
import {
  getConnectionsResponseConnectLinksValue,
  getConnectionsResponseConnectLinksValueRequest,
  getConnectionsResponseConnectLinksValueResponse,
} from '../../../../../../src/api/resources/connections/types/GetConnectionsResponseConnectLinksValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetConnectionsResponseConnectLinksValue', () => {
  it('round-trips fully populated', () => {
    const value = {
      expiresAt: 'test-value',
      label: 'test-value',
      maxUses: -9007199254740991,
      uses: -9007199254740991,
    } as never;
    const wire = getConnectionsResponseConnectLinksValueRequest.parse(value);
    const roundTripped = getConnectionsResponseConnectLinksValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

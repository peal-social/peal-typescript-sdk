import { describe, it, expect } from 'vitest';
import {
  getFernRootResponseConnectionsValue,
  getFernRootResponseConnectionsValueRequest,
  getFernRootResponseConnectionsValueResponse,
} from '../../../../src/api/types/GetFernRootResponseConnectionsValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetFernRootResponseConnectionsValue', () => {
  it('round-trips fully populated', () => {
    const value = {
      displayName: 'test-value',
      handle: 'test-value',
      platform: 'linkedin',
      status: 'active',
      tokenExpiresAt: 'test-value',
      xAnalyticsOptIn: true,
    } as never;
    const wire = getFernRootResponseConnectionsValueRequest.parse(value);
    const roundTripped = getFernRootResponseConnectionsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null tokenExpiresAt', () => {
    const value = {
      displayName: 'test-value',
      handle: 'test-value',
      platform: 'linkedin',
      status: 'active',
      tokenExpiresAt: null,
      xAnalyticsOptIn: true,
    } as never;
    const wire = getFernRootResponseConnectionsValueRequest.parse(value);
    const roundTripped = getFernRootResponseConnectionsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

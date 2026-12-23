import { describe, it, expect } from 'vitest';
import {
  blueskyConnection,
  blueskyConnectionRequest,
  blueskyConnectionResponse,
} from '../../../../src/api/types/BlueskyConnection';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BlueskyConnection', () => {
  it('round-trips fully populated', () => {
    const value = {
      credentialsMode: 'app_password',
      externalAccountId: 'test-value',
      handle: 'test-value',
      id: 'test-value',
      platform: 'bluesky',
      profileId: 'test-value',
      serviceUrl: 'test-value',
      status: 'active',
    } as never;
    const wire = blueskyConnectionRequest.parse(value);
    const roundTripped = blueskyConnectionResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null profileId', () => {
    const value = {
      credentialsMode: 'app_password',
      externalAccountId: 'test-value',
      handle: 'test-value',
      id: 'test-value',
      platform: 'bluesky',
      profileId: null,
      serviceUrl: 'test-value',
      status: 'active',
    } as never;
    const wire = blueskyConnectionRequest.parse(value);
    const roundTripped = blueskyConnectionResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

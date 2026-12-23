import { describe, it, expect } from 'vitest';
import {
  connectBlueskyAppPasswordConnectionsResponse,
  connectBlueskyAppPasswordConnectionsResponseRequest,
  connectBlueskyAppPasswordConnectionsResponseResponse,
} from '../../../../../../src/api/resources/connections/types/ConnectBlueskyAppPasswordConnectionsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConnectBlueskyAppPasswordConnectionsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: {
        credentialsMode: 'app_password',
        externalAccountId: 'test-value',
        handle: 'test-value',
        id: 'test-value',
        platform: 'bluesky',
        profileId: 'test-value',
        serviceUrl: 'test-value',
        status: 'active',
      },
    } as never;
    const wire = connectBlueskyAppPasswordConnectionsResponseRequest.parse(value);
    const roundTripped = connectBlueskyAppPasswordConnectionsResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

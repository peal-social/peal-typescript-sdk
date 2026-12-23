import { describe, it, expect } from 'vitest';
import {
  finalizeConnectSessionsResponse,
  finalizeConnectSessionsResponseRequest,
  finalizeConnectSessionsResponseResponse,
} from '../../../../../../src/api/resources/connectSessions/types/FinalizeConnectSessionsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FinalizeConnectSessionsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: {
        candidates: [
          { displayName: 'test-value', externalAccountId: 'test-value', handle: 'test-value' },
        ],
        connectUrl: 'test-value',
        createdAt: 'test-value',
        credentialsMode: 'managed_oauth',
        expiresAt: 'test-value',
        headless: true,
        id: 'test-value',
        platform: 'linkedin',
        profileId: 'test-value',
        redirectUrl: 'test-value',
        scopes: ['test-value'],
        selectedAccountIds: ['test-value'],
        status: 'pending',
        updatedAt: 'test-value',
      },
    } as never;
    const wire = finalizeConnectSessionsResponseRequest.parse(value);
    const roundTripped = finalizeConnectSessionsResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

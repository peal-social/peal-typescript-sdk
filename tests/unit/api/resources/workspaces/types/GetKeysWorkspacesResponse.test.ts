import { describe, it, expect } from 'vitest';
import {
  getKeysWorkspacesResponse,
  getKeysWorkspacesResponseRequest,
  getKeysWorkspacesResponseResponse,
} from '../../../../../../src/api/resources/workspaces/types/GetKeysWorkspacesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetKeysWorkspacesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      apiKeys: { key: { label: 'test-value', prefix: 'test-value', scopes: ['workspace:read'] } },
      oauthClients: {
        key: { clientId: 'test-value', clientName: 'test-value', scopes: ['workspace:read'] },
      },
    } as never;
    const wire = getKeysWorkspacesResponseRequest.parse(value);
    const roundTripped = getKeysWorkspacesResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

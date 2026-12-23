import { describe, it, expect } from 'vitest';
import {
  getMembersWorkspacesResponse,
  getMembersWorkspacesResponseRequest,
  getMembersWorkspacesResponseResponse,
} from '../../../../../../src/api/resources/workspaces/types/GetMembersWorkspacesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetMembersWorkspacesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      erased: true,
      invitations: { key: { email: 'test-value', role: 'owner' } },
      members: { key: 'owner' },
      name: 'test-value',
      slug: 'test-value',
      timeZone: 'test-value',
    } as never;
    const wire = getMembersWorkspacesResponseRequest.parse(value);
    const roundTripped = getMembersWorkspacesResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null name', () => {
    const value = {
      erased: true,
      invitations: { key: { email: 'test-value', role: 'owner' } },
      members: { key: 'owner' },
      name: null,
      slug: 'test-value',
      timeZone: 'test-value',
    } as never;
    const wire = getMembersWorkspacesResponseRequest.parse(value);
    const roundTripped = getMembersWorkspacesResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null slug', () => {
    const value = {
      erased: true,
      invitations: { key: { email: 'test-value', role: 'owner' } },
      members: { key: 'owner' },
      name: 'test-value',
      slug: null,
      timeZone: 'test-value',
    } as never;
    const wire = getMembersWorkspacesResponseRequest.parse(value);
    const roundTripped = getMembersWorkspacesResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null timeZone', () => {
    const value = {
      erased: true,
      invitations: { key: { email: 'test-value', role: 'owner' } },
      members: { key: 'owner' },
      name: 'test-value',
      slug: 'test-value',
      timeZone: null,
    } as never;
    const wire = getMembersWorkspacesResponseRequest.parse(value);
    const roundTripped = getMembersWorkspacesResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  upsertByExternalIdProfilesResponse,
  upsertByExternalIdProfilesResponseRequest,
  upsertByExternalIdProfilesResponseResponse,
} from '../../../../../../src/api/resources/profiles/types/UpsertByExternalIdProfilesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpsertByExternalIdProfilesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      created: true,
      data: {
        createdAt: 'test-value',
        displayName: 'test-value',
        externalId: 'test-value',
        id: 'test-value',
        metadata: { key: 'test-value' },
        organizationId: 'test-value',
        timeZone: 'test-value',
        updatedAt: 'test-value',
      },
    } as never;
    const wire = upsertByExternalIdProfilesResponseRequest.parse(value);
    const roundTripped = upsertByExternalIdProfilesResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

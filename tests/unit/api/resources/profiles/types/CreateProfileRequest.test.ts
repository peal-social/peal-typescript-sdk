import { describe, it, expect } from 'vitest';
import {
  createProfileRequest,
  createProfileRequestRequest,
  createProfileRequestResponse,
} from '../../../../../../src/api/resources/profiles/types/CreateProfileRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateProfileRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      displayName: 'test-value',
      externalId: 'test-value',
      metadata: { key: 'test-value' },
      timeZone: 'test-value',
    } as never;
    const wire = createProfileRequestRequest.parse(value);
    const roundTripped = createProfileRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit metadata', () => {
    const value = {
      displayName: 'test-value',
      externalId: 'test-value',
      timeZone: 'test-value',
    } as never;
    const wire = createProfileRequestRequest.parse(value);
    const roundTripped = createProfileRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timeZone', () => {
    const value = {
      displayName: 'test-value',
      externalId: 'test-value',
      metadata: { key: 'test-value' },
    } as never;
    const wire = createProfileRequestRequest.parse(value);
    const roundTripped = createProfileRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

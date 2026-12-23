import { describe, it, expect } from 'vitest';
import {
  blueskyAppPasswordConnectRequest,
  blueskyAppPasswordConnectRequestRequest,
  blueskyAppPasswordConnectRequestResponse,
} from '../../../../../../src/api/resources/connections/types/BlueskyAppPasswordConnectRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BlueskyAppPasswordConnectRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      appPassword: 'test-value',
      identifier: 'test-value',
      profileId: 'test-value',
      serviceUrl: 'test-value',
    } as never;
    const wire = blueskyAppPasswordConnectRequestRequest.parse(value);
    const roundTripped = blueskyAppPasswordConnectRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit profileId', () => {
    const value = {
      appPassword: 'test-value',
      identifier: 'test-value',
      serviceUrl: 'test-value',
    } as never;
    const wire = blueskyAppPasswordConnectRequestRequest.parse(value);
    const roundTripped = blueskyAppPasswordConnectRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit serviceUrl', () => {
    const value = {
      appPassword: 'test-value',
      identifier: 'test-value',
      profileId: 'test-value',
    } as never;
    const wire = blueskyAppPasswordConnectRequestRequest.parse(value);
    const roundTripped = blueskyAppPasswordConnectRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

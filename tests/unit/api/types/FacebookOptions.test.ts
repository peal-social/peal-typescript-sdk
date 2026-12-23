import { describe, it, expect } from 'vitest';
import {
  facebookOptions,
  facebookOptionsRequest,
  facebookOptionsResponse,
} from '../../../../src/api/types/FacebookOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FacebookOptions', () => {
  it('round-trips fully populated', () => {
    const value = { format: 'feed', platform: {}, videoTitle: 'test-value' } as never;
    const wire = facebookOptionsRequest.parse(value);
    const roundTripped = facebookOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit format', () => {
    const value = { platform: {}, videoTitle: 'test-value' } as never;
    const wire = facebookOptionsRequest.parse(value);
    const roundTripped = facebookOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platform', () => {
    const value = { format: 'feed', videoTitle: 'test-value' } as never;
    const wire = facebookOptionsRequest.parse(value);
    const roundTripped = facebookOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit videoTitle', () => {
    const value = { format: 'feed', platform: {} } as never;
    const wire = facebookOptionsRequest.parse(value);
    const roundTripped = facebookOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

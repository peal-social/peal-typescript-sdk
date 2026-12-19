import { describe, it, expect } from 'vitest';
import { xOptions, xOptionsRequest, xOptionsResponse } from '../../../../src/api/types/XOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('XOptions', () => {
  it('round-trips fully populated', () => {
    const value = {
      communityId: 'test-value',
      madeWithAi: true,
      paidPartnership: true,
      platform: {},
      replySettings: 'following',
      shareWithFollowers: true,
    } as never;
    const wire = xOptionsRequest.parse(value);
    const roundTripped = xOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit communityId', () => {
    const value = {
      madeWithAi: true,
      paidPartnership: true,
      platform: {},
      replySettings: 'following',
      shareWithFollowers: true,
    } as never;
    const wire = xOptionsRequest.parse(value);
    const roundTripped = xOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit madeWithAi', () => {
    const value = {
      communityId: 'test-value',
      paidPartnership: true,
      platform: {},
      replySettings: 'following',
      shareWithFollowers: true,
    } as never;
    const wire = xOptionsRequest.parse(value);
    const roundTripped = xOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit paidPartnership', () => {
    const value = {
      communityId: 'test-value',
      madeWithAi: true,
      platform: {},
      replySettings: 'following',
      shareWithFollowers: true,
    } as never;
    const wire = xOptionsRequest.parse(value);
    const roundTripped = xOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platform', () => {
    const value = {
      communityId: 'test-value',
      madeWithAi: true,
      paidPartnership: true,
      replySettings: 'following',
      shareWithFollowers: true,
    } as never;
    const wire = xOptionsRequest.parse(value);
    const roundTripped = xOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit replySettings', () => {
    const value = {
      communityId: 'test-value',
      madeWithAi: true,
      paidPartnership: true,
      platform: {},
      shareWithFollowers: true,
    } as never;
    const wire = xOptionsRequest.parse(value);
    const roundTripped = xOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit shareWithFollowers', () => {
    const value = {
      communityId: 'test-value',
      madeWithAi: true,
      paidPartnership: true,
      platform: {},
      replySettings: 'following',
    } as never;
    const wire = xOptionsRequest.parse(value);
    const roundTripped = xOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

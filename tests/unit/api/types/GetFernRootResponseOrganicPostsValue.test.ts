import { describe, it, expect } from 'vitest';
import {
  getFernRootResponseOrganicPostsValue,
  getFernRootResponseOrganicPostsValueRequest,
  getFernRootResponseOrganicPostsValueResponse,
} from '../../../../src/api/types/GetFernRootResponseOrganicPostsValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetFernRootResponseOrganicPostsValue', () => {
  it('round-trips fully populated', () => {
    const value = {
      comments: 0,
      impressions: 0,
      likes: 0,
      platform: 'linkedin',
      postId: 'test-value',
      saves: 0,
      shares: 0,
      source: 'peal',
      views: 0,
    } as never;
    const wire = getFernRootResponseOrganicPostsValueRequest.parse(value);
    const roundTripped = getFernRootResponseOrganicPostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null postId', () => {
    const value = {
      comments: 0,
      impressions: 0,
      likes: 0,
      platform: 'linkedin',
      postId: null,
      saves: 0,
      shares: 0,
      source: 'peal',
      views: 0,
    } as never;
    const wire = getFernRootResponseOrganicPostsValueRequest.parse(value);
    const roundTripped = getFernRootResponseOrganicPostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

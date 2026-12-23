import { describe, it, expect } from 'vitest';
import {
  getReviewsResponseBatchesValue,
  getReviewsResponseBatchesValueRequest,
  getReviewsResponseBatchesValueResponse,
} from '../../../../../../src/api/resources/reviews/types/GetReviewsResponseBatchesValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetReviewsResponseBatchesValue', () => {
  it('round-trips fully populated', () => {
    const value = {
      decidedCount: -9007199254740991,
      expiresAt: 'test-value',
      postCount: -9007199254740991,
      status: 'open',
      title: 'test-value',
    } as never;
    const wire = getReviewsResponseBatchesValueRequest.parse(value);
    const roundTripped = getReviewsResponseBatchesValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

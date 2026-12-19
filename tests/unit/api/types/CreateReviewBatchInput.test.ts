import { describe, it, expect } from 'vitest';
import {
  createReviewBatchInput,
  createReviewBatchInputRequest,
  createReviewBatchInputResponse,
} from '../../../../src/api/types/CreateReviewBatchInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateReviewBatchInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      expiresAt: 'test-value',
      postIds: ['test-value'],
      reviewBatchId: 'test-value',
      title: 'test-value',
      tokenDigest: 'test-value',
      workspaceId: 'test-value',
    } as never;
    const wire = createReviewBatchInputRequest.parse(value);
    const roundTripped = createReviewBatchInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

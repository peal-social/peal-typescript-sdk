import { describe, it, expect } from 'vitest';
import {
  recordReviewDecisionInput,
  recordReviewDecisionInputRequest,
  recordReviewDecisionInputResponse,
} from '../../../../src/api/types/RecordReviewDecisionInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RecordReviewDecisionInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      comment: 'test-value',
      decision: 'approved',
      postId: 'test-value',
      reviewBatchId: 'test-value',
      reviewerName: 'test-value',
      tokenDigest: 'test-value',
    } as never;
    const wire = recordReviewDecisionInputRequest.parse(value);
    const roundTripped = recordReviewDecisionInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null comment', () => {
    const value = {
      comment: null,
      decision: 'approved',
      postId: 'test-value',
      reviewBatchId: 'test-value',
      reviewerName: 'test-value',
      tokenDigest: 'test-value',
    } as never;
    const wire = recordReviewDecisionInputRequest.parse(value);
    const roundTripped = recordReviewDecisionInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null tokenDigest', () => {
    const value = {
      comment: 'test-value',
      decision: 'approved',
      postId: 'test-value',
      reviewBatchId: 'test-value',
      reviewerName: 'test-value',
      tokenDigest: null,
    } as never;
    const wire = recordReviewDecisionInputRequest.parse(value);
    const roundTripped = recordReviewDecisionInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

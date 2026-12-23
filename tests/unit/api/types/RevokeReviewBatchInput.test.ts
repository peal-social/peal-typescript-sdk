import { describe, it, expect } from 'vitest';
import {
  revokeReviewBatchInput,
  revokeReviewBatchInputRequest,
  revokeReviewBatchInputResponse,
} from '../../../../src/api/types/RevokeReviewBatchInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RevokeReviewBatchInput', () => {
  it('round-trips fully populated', () => {
    const value = { reviewBatchId: 'test-value', workspaceId: 'test-value' } as never;
    const wire = revokeReviewBatchInputRequest.parse(value);
    const roundTripped = revokeReviewBatchInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

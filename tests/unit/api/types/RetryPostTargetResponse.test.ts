import { describe, it, expect } from 'vitest';
import {
  retryPostTargetResponse,
  retryPostTargetResponseRequest,
  retryPostTargetResponseResponse,
} from '../../../../src/api/types/RetryPostTargetResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RetryPostTargetResponse', () => {
  it('round-trips fully populated', () => {
    const value = { postId: 'test-value', status: 'queued', targetId: 'test-value' } as never;
    const wire = retryPostTargetResponseRequest.parse(value);
    const roundTripped = retryPostTargetResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

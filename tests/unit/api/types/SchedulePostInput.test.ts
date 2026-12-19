import { describe, it, expect } from 'vitest';
import {
  schedulePostInput,
  schedulePostInputRequest,
  schedulePostInputResponse,
} from '../../../../src/api/types/SchedulePostInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SchedulePostInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      postId: 'test-value',
      scheduledAt: 'test-value',
      timeZone: 'test-value',
      workspaceId: 'test-value',
    } as never;
    const wire = schedulePostInputRequest.parse(value);
    const roundTripped = schedulePostInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

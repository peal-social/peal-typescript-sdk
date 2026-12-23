import { describe, it, expect } from 'vitest';
import {
  validatePostResponseWarningsItem,
  validatePostResponseWarningsItemRequest,
  validatePostResponseWarningsItemResponse,
} from '../../../../src/api/types/ValidatePostResponseWarningsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ValidatePostResponseWarningsItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      code: 'test-value',
      message: 'test-value',
      partIndex: -9007199254740991,
      platform: 'linkedin',
      targetId: 'test-value',
    } as never;
    const wire = validatePostResponseWarningsItemRequest.parse(value);
    const roundTripped = validatePostResponseWarningsItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  forbiddenErrorBody,
  forbiddenErrorBodyRequest,
  forbiddenErrorBodyResponse,
} from '../../../../src/api/types/ForbiddenErrorBody';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ForbiddenErrorBody', () => {
  it('accepts branch: ForbiddenEncoded', () => {
    const value = { _tag: 'Forbidden', reason: 'test-value' } as never;
    expect(() =>
      forbiddenErrorBodyResponse.parse(forbiddenErrorBodyRequest.parse(value)),
    ).not.toThrow();
  });
  it('accepts branch: HumanSessionRequiredEncoded', () => {
    const value = { action: 'test-value', _tag: 'HumanSessionRequired' } as never;
    expect(() =>
      forbiddenErrorBodyResponse.parse(forbiddenErrorBodyRequest.parse(value)),
    ).not.toThrow();
  });
});

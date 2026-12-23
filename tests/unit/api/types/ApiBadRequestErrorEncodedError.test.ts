import { describe, it, expect } from 'vitest';
import {
  apiBadRequestErrorEncodedError,
  apiBadRequestErrorEncodedErrorRequest,
  apiBadRequestErrorEncodedErrorResponse,
} from '../../../../src/api/types/ApiBadRequestErrorEncodedError';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ApiBadRequestErrorEncodedError', () => {
  it('round-trips fully populated', () => {
    const value = {
      code: 'INVALID_REQUEST',
      hint: 'test-value',
      message: 'test-value',
      retryable: true,
    } as never;
    const wire = apiBadRequestErrorEncodedErrorRequest.parse(value);
    const roundTripped = apiBadRequestErrorEncodedErrorResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hint', () => {
    const value = { code: 'INVALID_REQUEST', message: 'test-value', retryable: true } as never;
    const wire = apiBadRequestErrorEncodedErrorRequest.parse(value);
    const roundTripped = apiBadRequestErrorEncodedErrorResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

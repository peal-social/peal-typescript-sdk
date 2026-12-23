import { describe, it, expect } from 'vitest';
import {
  initiateMediaUploadResponsePartsItem,
  initiateMediaUploadResponsePartsItemRequest,
  initiateMediaUploadResponsePartsItemResponse,
} from '../../../../src/api/types/InitiateMediaUploadResponsePartsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InitiateMediaUploadResponsePartsItem', () => {
  it('round-trips fully populated', () => {
    const value = { partNumber: -9007199254740991, uploadUrl: 'test-value' } as never;
    const wire = initiateMediaUploadResponsePartsItemRequest.parse(value);
    const roundTripped = initiateMediaUploadResponsePartsItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

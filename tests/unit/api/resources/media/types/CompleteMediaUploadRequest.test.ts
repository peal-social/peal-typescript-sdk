import { describe, it, expect } from 'vitest';
import {
  completeMediaUploadRequest,
  completeMediaUploadRequestRequest,
  completeMediaUploadRequestResponse,
} from '../../../../../../src/api/resources/media/types/CompleteMediaUploadRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CompleteMediaUploadRequest', () => {
  it('round-trips fully populated', () => {
    const value = { parts: [{ etag: 'test-value', partNumber: 1 }], sha256: 'test-value' } as never;
    const wire = completeMediaUploadRequestRequest.parse(value);
    const roundTripped = completeMediaUploadRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parts', () => {
    const value = { sha256: 'test-value' } as never;
    const wire = completeMediaUploadRequestRequest.parse(value);
    const roundTripped = completeMediaUploadRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sha256', () => {
    const value = { parts: [{ etag: 'test-value', partNumber: 1 }] } as never;
    const wire = completeMediaUploadRequestRequest.parse(value);
    const roundTripped = completeMediaUploadRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

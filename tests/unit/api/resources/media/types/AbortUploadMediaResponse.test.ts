import { describe, it, expect } from 'vitest';
import {
  abortUploadMediaResponse,
  abortUploadMediaResponseRequest,
  abortUploadMediaResponseResponse,
} from '../../../../../../src/api/resources/media/types/AbortUploadMediaResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AbortUploadMediaResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: {
        mediaId: 'test-value',
        objectKey: 'test-value',
        publicUrl: 'test-value',
        status: 'ready',
      },
    } as never;
    const wire = abortUploadMediaResponseRequest.parse(value);
    const roundTripped = abortUploadMediaResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

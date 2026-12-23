import { describe, it, expect } from 'vitest';
import {
  initiateMediaUploadRequest,
  initiateMediaUploadRequestRequest,
  initiateMediaUploadRequestResponse,
} from '../../../../../../src/api/resources/media/types/InitiateMediaUploadRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InitiateMediaUploadRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      byteSize: 9007199254740991,
      fileName: 'test-value',
      mimeType: 'image/gif',
      multipart: true,
      partSizeBytes: 5242880,
      profileId: 'test-value',
    } as never;
    const wire = initiateMediaUploadRequestRequest.parse(value);
    const roundTripped = initiateMediaUploadRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit multipart', () => {
    const value = {
      byteSize: 9007199254740991,
      fileName: 'test-value',
      mimeType: 'image/gif',
      partSizeBytes: 5242880,
      profileId: 'test-value',
    } as never;
    const wire = initiateMediaUploadRequestRequest.parse(value);
    const roundTripped = initiateMediaUploadRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit partSizeBytes', () => {
    const value = {
      byteSize: 9007199254740991,
      fileName: 'test-value',
      mimeType: 'image/gif',
      multipart: true,
      profileId: 'test-value',
    } as never;
    const wire = initiateMediaUploadRequestRequest.parse(value);
    const roundTripped = initiateMediaUploadRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit profileId', () => {
    const value = {
      byteSize: 9007199254740991,
      fileName: 'test-value',
      mimeType: 'image/gif',
      multipart: true,
      partSizeBytes: 5242880,
    } as never;
    const wire = initiateMediaUploadRequestRequest.parse(value);
    const roundTripped = initiateMediaUploadRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

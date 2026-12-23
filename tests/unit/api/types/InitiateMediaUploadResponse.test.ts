import { describe, it, expect } from 'vitest';
import {
  initiateMediaUploadResponse,
  initiateMediaUploadResponseRequest,
  initiateMediaUploadResponseResponse,
} from '../../../../src/api/types/InitiateMediaUploadResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InitiateMediaUploadResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      bucket: 'test-value',
      expiresInSeconds: -9007199254740991,
      headers: { key: 'test-value' },
      mediaId: 'test-value',
      objectKey: 'test-value',
      partSizeBytes: -9007199254740991,
      parts: [{ partNumber: -9007199254740991, uploadUrl: 'test-value' }],
      publicUrl: 'test-value',
      uploadId: 'test-value',
      uploadMode: 'single_put',
      uploadUrl: 'test-value',
      zeroRecompression: true,
    } as never;
    const wire = initiateMediaUploadResponseRequest.parse(value);
    const roundTripped = initiateMediaUploadResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit headers', () => {
    const value = {
      bucket: 'test-value',
      expiresInSeconds: -9007199254740991,
      mediaId: 'test-value',
      objectKey: 'test-value',
      partSizeBytes: -9007199254740991,
      parts: [{ partNumber: -9007199254740991, uploadUrl: 'test-value' }],
      publicUrl: 'test-value',
      uploadId: 'test-value',
      uploadMode: 'single_put',
      uploadUrl: 'test-value',
      zeroRecompression: true,
    } as never;
    const wire = initiateMediaUploadResponseRequest.parse(value);
    const roundTripped = initiateMediaUploadResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit partSizeBytes', () => {
    const value = {
      bucket: 'test-value',
      expiresInSeconds: -9007199254740991,
      headers: { key: 'test-value' },
      mediaId: 'test-value',
      objectKey: 'test-value',
      parts: [{ partNumber: -9007199254740991, uploadUrl: 'test-value' }],
      publicUrl: 'test-value',
      uploadId: 'test-value',
      uploadMode: 'single_put',
      uploadUrl: 'test-value',
      zeroRecompression: true,
    } as never;
    const wire = initiateMediaUploadResponseRequest.parse(value);
    const roundTripped = initiateMediaUploadResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parts', () => {
    const value = {
      bucket: 'test-value',
      expiresInSeconds: -9007199254740991,
      headers: { key: 'test-value' },
      mediaId: 'test-value',
      objectKey: 'test-value',
      partSizeBytes: -9007199254740991,
      publicUrl: 'test-value',
      uploadId: 'test-value',
      uploadMode: 'single_put',
      uploadUrl: 'test-value',
      zeroRecompression: true,
    } as never;
    const wire = initiateMediaUploadResponseRequest.parse(value);
    const roundTripped = initiateMediaUploadResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit uploadId', () => {
    const value = {
      bucket: 'test-value',
      expiresInSeconds: -9007199254740991,
      headers: { key: 'test-value' },
      mediaId: 'test-value',
      objectKey: 'test-value',
      partSizeBytes: -9007199254740991,
      parts: [{ partNumber: -9007199254740991, uploadUrl: 'test-value' }],
      publicUrl: 'test-value',
      uploadMode: 'single_put',
      uploadUrl: 'test-value',
      zeroRecompression: true,
    } as never;
    const wire = initiateMediaUploadResponseRequest.parse(value);
    const roundTripped = initiateMediaUploadResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit uploadUrl', () => {
    const value = {
      bucket: 'test-value',
      expiresInSeconds: -9007199254740991,
      headers: { key: 'test-value' },
      mediaId: 'test-value',
      objectKey: 'test-value',
      partSizeBytes: -9007199254740991,
      parts: [{ partNumber: -9007199254740991, uploadUrl: 'test-value' }],
      publicUrl: 'test-value',
      uploadId: 'test-value',
      uploadMode: 'single_put',
      zeroRecompression: true,
    } as never;
    const wire = initiateMediaUploadResponseRequest.parse(value);
    const roundTripped = initiateMediaUploadResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

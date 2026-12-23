import { describe, it, expect } from 'vitest';
import {
  validatePostRequestPartsItemMediaItem,
  validatePostRequestPartsItemMediaItemRequest,
  validatePostRequestPartsItemMediaItemResponse,
} from '../../../../../../src/api/resources/posts/types/ValidatePostRequestPartsItemMediaItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ValidatePostRequestPartsItemMediaItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      altText: 'test-value',
      byteSize: 9007199254740991,
      contentType: 'image/gif',
      durationMs: 0,
      height: 9007199254740991,
      width: 9007199254740991,
    } as never;
    const wire = validatePostRequestPartsItemMediaItemRequest.parse(value);
    const roundTripped = validatePostRequestPartsItemMediaItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit altText', () => {
    const value = {
      byteSize: 9007199254740991,
      contentType: 'image/gif',
      durationMs: 0,
      height: 9007199254740991,
      width: 9007199254740991,
    } as never;
    const wire = validatePostRequestPartsItemMediaItemRequest.parse(value);
    const roundTripped = validatePostRequestPartsItemMediaItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationMs', () => {
    const value = {
      altText: 'test-value',
      byteSize: 9007199254740991,
      contentType: 'image/gif',
      height: 9007199254740991,
      width: 9007199254740991,
    } as never;
    const wire = validatePostRequestPartsItemMediaItemRequest.parse(value);
    const roundTripped = validatePostRequestPartsItemMediaItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit height', () => {
    const value = {
      altText: 'test-value',
      byteSize: 9007199254740991,
      contentType: 'image/gif',
      durationMs: 0,
      width: 9007199254740991,
    } as never;
    const wire = validatePostRequestPartsItemMediaItemRequest.parse(value);
    const roundTripped = validatePostRequestPartsItemMediaItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit width', () => {
    const value = {
      altText: 'test-value',
      byteSize: 9007199254740991,
      contentType: 'image/gif',
      durationMs: 0,
      height: 9007199254740991,
    } as never;
    const wire = validatePostRequestPartsItemMediaItemRequest.parse(value);
    const roundTripped = validatePostRequestPartsItemMediaItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

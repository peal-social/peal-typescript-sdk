import { describe, it, expect } from 'vitest';
import {
  getFernRootResponsePostsValueTargetsItem,
  getFernRootResponsePostsValueTargetsItemRequest,
  getFernRootResponsePostsValueTargetsItemResponse,
} from '../../../../src/api/types/GetFernRootResponsePostsValueTargetsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetFernRootResponsePostsValueTargetsItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      options: {
        disableReshare: true,
        documentTitle: 'test-value',
        linkDescription: 'test-value',
        linkTitle: 'test-value',
        linkUrl: 'test-value',
        platform: {},
      },
      overrideParts: [{ mediaIds: ['test-value'], text: 'test-value' }],
      platform: 'linkedin',
      socialAccountId: 'test-value',
      targetId: 'test-value',
    } as never;
    const wire = getFernRootResponsePostsValueTargetsItemRequest.parse(value);
    const roundTripped = getFernRootResponsePostsValueTargetsItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit options', () => {
    const value = {
      overrideParts: [{ mediaIds: ['test-value'], text: 'test-value' }],
      platform: 'linkedin',
      socialAccountId: 'test-value',
      targetId: 'test-value',
    } as never;
    const wire = getFernRootResponsePostsValueTargetsItemRequest.parse(value);
    const roundTripped = getFernRootResponsePostsValueTargetsItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit overrideParts', () => {
    const value = {
      options: {
        disableReshare: true,
        documentTitle: 'test-value',
        linkDescription: 'test-value',
        linkTitle: 'test-value',
        linkUrl: 'test-value',
        platform: {},
      },
      platform: 'linkedin',
      socialAccountId: 'test-value',
      targetId: 'test-value',
    } as never;
    const wire = getFernRootResponsePostsValueTargetsItemRequest.parse(value);
    const roundTripped = getFernRootResponsePostsValueTargetsItemResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  updatePostInput,
  updatePostInputRequest,
  updatePostInputResponse,
} from '../../../../src/api/types/UpdatePostInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdatePostInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      postId: 'test-value',
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
        },
      ],
      title: 'test-value',
      workspaceId: 'test-value',
    } as never;
    const wire = updatePostInputRequest.parse(value);
    const roundTripped = updatePostInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      postId: 'test-value',
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
        },
      ],
      workspaceId: 'test-value',
    } as never;
    const wire = updatePostInputRequest.parse(value);
    const roundTripped = updatePostInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

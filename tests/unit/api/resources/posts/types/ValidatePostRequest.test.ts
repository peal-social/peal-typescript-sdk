import { describe, it, expect } from 'vitest';
import {
  validatePostRequest,
  validatePostRequestRequest,
  validatePostRequestResponse,
} from '../../../../../../src/api/resources/posts/types/ValidatePostRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ValidatePostRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      parts: [
        {
          media: [
            {
              altText: 'test-value',
              byteSize: 9007199254740991,
              contentType: 'image/gif',
              durationMs: 0,
              height: 9007199254740991,
              width: 9007199254740991,
            },
          ],
          text: 'test-value',
        },
      ],
      targets: [
        {
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          platform: 'linkedin',
          targetId: 'test-value',
        },
      ],
    } as never;
    const wire = validatePostRequestRequest.parse(value);
    const roundTripped = validatePostRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

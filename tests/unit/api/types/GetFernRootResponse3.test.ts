import { describe, it, expect } from 'vitest';
import {
  getFernRootResponse3,
  getFernRootResponse3Request,
  getFernRootResponse3Response,
} from '../../../../src/api/types/GetFernRootResponse3';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetFernRootResponse3', () => {
  it('round-trips fully populated', () => {
    const value = {
      posts: {
        key: {
          partCount: -9007199254740991,
          parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          previewText: 'test-value',
          scheduledAt: 'test-value',
          status: 'draft',
          targetCount: -9007199254740991,
          targets: [
            { platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' },
          ],
          timeZone: 'test-value',
        },
      },
    } as never;
    const wire = getFernRootResponse3Request.parse(value);
    const roundTripped = getFernRootResponse3Response.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

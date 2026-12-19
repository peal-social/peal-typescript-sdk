import { describe, it, expect } from 'vitest';
import {
  getFernRootResponse2,
  getFernRootResponse2Request,
  getFernRootResponse2Response,
} from '../../../../src/api/types/GetFernRootResponse2';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetFernRootResponse2', () => {
  it('round-trips fully populated', () => {
    const value = {
      connectLinks: {
        key: {
          expiresAt: 'test-value',
          label: 'test-value',
          maxUses: -9007199254740991,
          uses: -9007199254740991,
        },
      },
      connections: {
        key: {
          displayName: 'test-value',
          handle: 'test-value',
          platform: 'linkedin',
          status: 'active',
          tokenExpiresAt: 'test-value',
          xAnalyticsOptIn: true,
        },
      },
    } as never;
    const wire = getFernRootResponse2Request.parse(value);
    const roundTripped = getFernRootResponse2Response.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

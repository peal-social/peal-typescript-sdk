import { describe, it, expect } from 'vitest';
import {
  capabilitiesResponseAds,
  capabilitiesResponseAdsRequest,
  capabilitiesResponseAdsResponse,
} from '../../../../src/api/types/CapabilitiesResponseAds';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CapabilitiesResponseAds', () => {
  it('round-trips fully populated', () => {
    const value = {
      google: {
        apiVersion: 'test-value',
        developerTokenRequired: true,
        flagState: 'ga_cloud',
        nativeDryRun: true,
        pausedByDefault: true,
        reason: 'test-value',
      },
      meta: {
        apiVersion: 'test-value',
        developerTokenRequired: true,
        flagState: 'ga_cloud',
        nativeDryRun: true,
        pausedByDefault: true,
        reason: 'test-value',
      },
      tiktok: {
        apiVersion: 'test-value',
        developerTokenRequired: true,
        flagState: 'ga_cloud',
        nativeDryRun: true,
        pausedByDefault: true,
        reason: 'test-value',
      },
      x: {
        apiVersion: 'test-value',
        developerTokenRequired: true,
        flagState: 'ga_cloud',
        nativeDryRun: true,
        pausedByDefault: true,
        reason: 'test-value',
      },
    } as never;
    const wire = capabilitiesResponseAdsRequest.parse(value);
    const roundTripped = capabilitiesResponseAdsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

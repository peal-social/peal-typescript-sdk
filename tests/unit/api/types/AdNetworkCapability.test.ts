import { describe, it, expect } from 'vitest';
import {
  adNetworkCapability,
  adNetworkCapabilityRequest,
  adNetworkCapabilityResponse,
} from '../../../../src/api/types/AdNetworkCapability';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AdNetworkCapability', () => {
  it('round-trips fully populated', () => {
    const value = {
      apiVersion: 'test-value',
      developerTokenRequired: true,
      flagState: 'ga_cloud',
      nativeDryRun: true,
      pausedByDefault: true,
      reason: 'test-value',
    } as never;
    const wire = adNetworkCapabilityRequest.parse(value);
    const roundTripped = adNetworkCapabilityResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit developerTokenRequired', () => {
    const value = {
      apiVersion: 'test-value',
      flagState: 'ga_cloud',
      nativeDryRun: true,
      pausedByDefault: true,
      reason: 'test-value',
    } as never;
    const wire = adNetworkCapabilityRequest.parse(value);
    const roundTripped = adNetworkCapabilityResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reason', () => {
    const value = {
      apiVersion: 'test-value',
      developerTokenRequired: true,
      flagState: 'ga_cloud',
      nativeDryRun: true,
      pausedByDefault: true,
    } as never;
    const wire = adNetworkCapabilityRequest.parse(value);
    const roundTripped = adNetworkCapabilityResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

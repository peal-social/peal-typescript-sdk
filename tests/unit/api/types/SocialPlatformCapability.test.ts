import { describe, it, expect } from 'vitest';
import {
  socialPlatformCapability,
  socialPlatformCapabilityRequest,
  socialPlatformCapabilityResponse,
} from '../../../../src/api/types/SocialPlatformCapability';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SocialPlatformCapability', () => {
  it('round-trips fully populated', () => {
    const value = {
      analyticsOptInDefault: true,
      apiVersion: 'test-value',
      credentialsModesSupported: ['managed_oauth'],
      flagState: 'ga_cloud',
      requiresHumanApprovalOnApiPublish: true,
    } as never;
    const wire = socialPlatformCapabilityRequest.parse(value);
    const roundTripped = socialPlatformCapabilityResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit analyticsOptInDefault', () => {
    const value = {
      apiVersion: 'test-value',
      credentialsModesSupported: ['managed_oauth'],
      flagState: 'ga_cloud',
      requiresHumanApprovalOnApiPublish: true,
    } as never;
    const wire = socialPlatformCapabilityRequest.parse(value);
    const roundTripped = socialPlatformCapabilityResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requiresHumanApprovalOnApiPublish', () => {
    const value = {
      analyticsOptInDefault: true,
      apiVersion: 'test-value',
      credentialsModesSupported: ['managed_oauth'],
      flagState: 'ga_cloud',
    } as never;
    const wire = socialPlatformCapabilityRequest.parse(value);
    const roundTripped = socialPlatformCapabilityResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  capabilitiesEnvelope,
  capabilitiesEnvelopeRequest,
  capabilitiesEnvelopeResponse,
} from '../../../../src/api/types/CapabilitiesEnvelope';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CapabilitiesEnvelope', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: {
        ads: {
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
        },
        mode: 'cloud',
        posthogConfigured: true,
        selfHostFailOpenApplied: true,
        social: {
          bluesky: {
            analyticsOptInDefault: true,
            apiVersion: 'test-value',
            credentialsModesSupported: ['managed_oauth'],
            flagState: 'ga_cloud',
            requiresHumanApprovalOnApiPublish: true,
          },
          facebook: {
            analyticsOptInDefault: true,
            apiVersion: 'test-value',
            credentialsModesSupported: ['managed_oauth'],
            flagState: 'ga_cloud',
            requiresHumanApprovalOnApiPublish: true,
          },
          instagram: {
            analyticsOptInDefault: true,
            apiVersion: 'test-value',
            credentialsModesSupported: ['managed_oauth'],
            flagState: 'ga_cloud',
            requiresHumanApprovalOnApiPublish: true,
          },
          linkedin: {
            analyticsOptInDefault: true,
            apiVersion: 'test-value',
            credentialsModesSupported: ['managed_oauth'],
            flagState: 'ga_cloud',
            requiresHumanApprovalOnApiPublish: true,
          },
          threads: {
            analyticsOptInDefault: true,
            apiVersion: 'test-value',
            credentialsModesSupported: ['managed_oauth'],
            flagState: 'ga_cloud',
            requiresHumanApprovalOnApiPublish: true,
          },
          tiktok: {
            analyticsOptInDefault: true,
            apiVersion: 'test-value',
            credentialsModesSupported: ['managed_oauth'],
            flagState: 'ga_cloud',
            requiresHumanApprovalOnApiPublish: true,
          },
          x: {
            analyticsOptInDefault: true,
            apiVersion: 'test-value',
            credentialsModesSupported: ['managed_oauth'],
            flagState: 'ga_cloud',
            requiresHumanApprovalOnApiPublish: true,
          },
          youtube: {
            analyticsOptInDefault: true,
            apiVersion: 'test-value',
            credentialsModesSupported: ['managed_oauth'],
            flagState: 'ga_cloud',
            requiresHumanApprovalOnApiPublish: true,
          },
        },
      },
    } as never;
    const wire = capabilitiesEnvelopeRequest.parse(value);
    const roundTripped = capabilitiesEnvelopeResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

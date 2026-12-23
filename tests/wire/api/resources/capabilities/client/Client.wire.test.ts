import { describe, it, expect, vi, afterEach } from 'vitest';
import { CapabilitiesClient } from '../../../../../../src/api/resources/capabilities/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

const baseUrl = 'https://wire-test.example.com';

describe('CapabilitiesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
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
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new CapabilitiesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.get();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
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
    });
  });
});

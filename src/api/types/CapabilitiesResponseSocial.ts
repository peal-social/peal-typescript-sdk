import * as core from '../../core';
import {
  SocialPlatformCapability,
  socialPlatformCapability,
  socialPlatformCapabilityRequest,
  socialPlatformCapabilityResponse,
} from './SocialPlatformCapability';

export interface CapabilitiesResponseSocial {
  /** Live capability status, API version, and credential modes for a social platform. */
  bluesky: SocialPlatformCapability;
  /** Live capability status, API version, and credential modes for a social platform. */
  facebook: SocialPlatformCapability;
  /** Live capability status, API version, and credential modes for a social platform. */
  instagram: SocialPlatformCapability;
  /** Live capability status, API version, and credential modes for a social platform. */
  linkedin: SocialPlatformCapability;
  /** Live capability status, API version, and credential modes for a social platform. */
  threads: SocialPlatformCapability;
  /** Live capability status, API version, and credential modes for a social platform. */
  tiktok: SocialPlatformCapability;
  /** Live capability status, API version, and credential modes for a social platform. */
  x: SocialPlatformCapability;
  /** Live capability status, API version, and credential modes for a social platform. */
  youtube: SocialPlatformCapability;
}

/**
 * Cast schema for the CapabilitiesResponseSocial model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const capabilitiesResponseSocial = core.cast.identity<CapabilitiesResponseSocial>();

/**
 * Cast schema for mapping API responses to the CapabilitiesResponseSocial application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const capabilitiesResponseSocialResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'bluesky',
      'facebook',
      'instagram',
      'linkedin',
      'threads',
      'tiktok',
      'x',
      'youtube',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      bluesky:
        raw['bluesky'] == null
          ? raw['bluesky']
          : socialPlatformCapabilityResponse.parse(raw['bluesky']),
      facebook:
        raw['facebook'] == null
          ? raw['facebook']
          : socialPlatformCapabilityResponse.parse(raw['facebook']),
      instagram:
        raw['instagram'] == null
          ? raw['instagram']
          : socialPlatformCapabilityResponse.parse(raw['instagram']),
      linkedin:
        raw['linkedin'] == null
          ? raw['linkedin']
          : socialPlatformCapabilityResponse.parse(raw['linkedin']),
      threads:
        raw['threads'] == null
          ? raw['threads']
          : socialPlatformCapabilityResponse.parse(raw['threads']),
      tiktok:
        raw['tiktok'] == null
          ? raw['tiktok']
          : socialPlatformCapabilityResponse.parse(raw['tiktok']),
      x: raw['x'] == null ? raw['x'] : socialPlatformCapabilityResponse.parse(raw['x']),
      youtube:
        raw['youtube'] == null
          ? raw['youtube']
          : socialPlatformCapabilityResponse.parse(raw['youtube']),
    };
  },
  ['bluesky', 'facebook', 'instagram', 'linkedin', 'threads', 'tiktok', 'x', 'youtube'],
);

/**
 * Cast schema for mapping the CapabilitiesResponseSocial application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const capabilitiesResponseSocialRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      bluesky:
        raw['bluesky'] == null
          ? raw['bluesky']
          : socialPlatformCapabilityRequest.parse(raw['bluesky']),
      facebook:
        raw['facebook'] == null
          ? raw['facebook']
          : socialPlatformCapabilityRequest.parse(raw['facebook']),
      instagram:
        raw['instagram'] == null
          ? raw['instagram']
          : socialPlatformCapabilityRequest.parse(raw['instagram']),
      linkedin:
        raw['linkedin'] == null
          ? raw['linkedin']
          : socialPlatformCapabilityRequest.parse(raw['linkedin']),
      threads:
        raw['threads'] == null
          ? raw['threads']
          : socialPlatformCapabilityRequest.parse(raw['threads']),
      tiktok:
        raw['tiktok'] == null
          ? raw['tiktok']
          : socialPlatformCapabilityRequest.parse(raw['tiktok']),
      x: raw['x'] == null ? raw['x'] : socialPlatformCapabilityRequest.parse(raw['x']),
      youtube:
        raw['youtube'] == null
          ? raw['youtube']
          : socialPlatformCapabilityRequest.parse(raw['youtube']),
    };
  },
  ['bluesky', 'facebook', 'instagram', 'linkedin', 'threads', 'tiktok', 'x', 'youtube'],
);

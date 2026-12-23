import * as core from '../../core';
import {
  CapabilitiesResponseAds,
  capabilitiesResponseAds,
  capabilitiesResponseAdsRequest,
  capabilitiesResponseAdsResponse,
} from './CapabilitiesResponseAds';
import { CapabilitiesResponseMode, capabilitiesResponseMode } from './CapabilitiesResponseMode';
import {
  CapabilitiesResponseSocial,
  capabilitiesResponseSocial,
  capabilitiesResponseSocialRequest,
  capabilitiesResponseSocialResponse,
} from './CapabilitiesResponseSocial';

/**
 * Live per-platform capability flags (Cloud PostHog fail-closed; self-host fail-open except gated X Ads).
 */
export interface CapabilitiesResponse {
  ads: CapabilitiesResponseAds;
  mode: CapabilitiesResponseMode;
  posthogConfigured: boolean;
  selfHostFailOpenApplied: boolean;
  social: CapabilitiesResponseSocial;
}

export namespace CapabilitiesResponse {
  export interface Ads {
    google: CapabilitiesResponseAds['google'];
    meta: CapabilitiesResponseAds['meta'];
    tiktok: CapabilitiesResponseAds['tiktok'];
    x: CapabilitiesResponseAds['x'];
  }
  export type Mode = CapabilitiesResponseMode;
  export const Mode = CapabilitiesResponseMode;
  export interface Social {
    bluesky: CapabilitiesResponseSocial['bluesky'];
    facebook: CapabilitiesResponseSocial['facebook'];
    instagram: CapabilitiesResponseSocial['instagram'];
    linkedin: CapabilitiesResponseSocial['linkedin'];
    threads: CapabilitiesResponseSocial['threads'];
    tiktok: CapabilitiesResponseSocial['tiktok'];
    x: CapabilitiesResponseSocial['x'];
    youtube: CapabilitiesResponseSocial['youtube'];
  }
}

/**
 * Cast schema for the CapabilitiesResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const capabilitiesResponse = core.cast.identity<CapabilitiesResponse>();

/**
 * Cast schema for mapping API responses to the CapabilitiesResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const capabilitiesResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'ads',
      'mode',
      'posthogConfigured',
      'selfHostFailOpenApplied',
      'social',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      ads: raw['ads'] == null ? raw['ads'] : capabilitiesResponseAdsResponse.parse(raw['ads']),
      mode: raw['mode'],
      posthogConfigured: raw['posthogConfigured'],
      selfHostFailOpenApplied: raw['selfHostFailOpenApplied'],
      social:
        raw['social'] == null
          ? raw['social']
          : capabilitiesResponseSocialResponse.parse(raw['social']),
    };
  },
  ['ads', 'mode', 'posthogConfigured', 'selfHostFailOpenApplied', 'social'],
);

/**
 * Cast schema for mapping the CapabilitiesResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const capabilitiesResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      ads: raw['ads'] == null ? raw['ads'] : capabilitiesResponseAdsRequest.parse(raw['ads']),
      mode: raw['mode'],
      posthogConfigured: raw['posthogConfigured'],
      selfHostFailOpenApplied: raw['selfHostFailOpenApplied'],
      social:
        raw['social'] == null
          ? raw['social']
          : capabilitiesResponseSocialRequest.parse(raw['social']),
    };
  },
  ['ads', 'mode', 'posthogConfigured', 'selfHostFailOpenApplied', 'social'],
);

import * as core from '../../core';
import {
  AdNetworkCapability,
  adNetworkCapability,
  adNetworkCapabilityRequest,
  adNetworkCapabilityResponse,
} from './AdNetworkCapability';

export interface CapabilitiesResponseAds {
  /** Live capability status, API version, and safety defaults for a paid ad network. */
  google: AdNetworkCapability;
  /** Live capability status, API version, and safety defaults for a paid ad network. */
  meta: AdNetworkCapability;
  /** Live capability status, API version, and safety defaults for a paid ad network. */
  tiktok: AdNetworkCapability;
  /** Live capability status, API version, and safety defaults for a paid ad network. */
  x: AdNetworkCapability;
}

/**
 * Cast schema for the CapabilitiesResponseAds model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const capabilitiesResponseAds = core.cast.identity<CapabilitiesResponseAds>();

/**
 * Cast schema for mapping API responses to the CapabilitiesResponseAds application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const capabilitiesResponseAdsResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['google', 'meta', 'tiktok', 'x']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      google:
        raw['google'] == null ? raw['google'] : adNetworkCapabilityResponse.parse(raw['google']),
      meta: raw['meta'] == null ? raw['meta'] : adNetworkCapabilityResponse.parse(raw['meta']),
      tiktok:
        raw['tiktok'] == null ? raw['tiktok'] : adNetworkCapabilityResponse.parse(raw['tiktok']),
      x: raw['x'] == null ? raw['x'] : adNetworkCapabilityResponse.parse(raw['x']),
    };
  },
  ['google', 'meta', 'tiktok', 'x'],
);

/**
 * Cast schema for mapping the CapabilitiesResponseAds application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const capabilitiesResponseAdsRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      google:
        raw['google'] == null ? raw['google'] : adNetworkCapabilityRequest.parse(raw['google']),
      meta: raw['meta'] == null ? raw['meta'] : adNetworkCapabilityRequest.parse(raw['meta']),
      tiktok:
        raw['tiktok'] == null ? raw['tiktok'] : adNetworkCapabilityRequest.parse(raw['tiktok']),
      x: raw['x'] == null ? raw['x'] : adNetworkCapabilityRequest.parse(raw['x']),
    };
  },
  ['google', 'meta', 'tiktok', 'x'],
);

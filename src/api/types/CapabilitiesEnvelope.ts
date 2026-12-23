import * as core from '../../core';
import {
  CapabilitiesResponse,
  capabilitiesResponse,
  capabilitiesResponseRequest,
  capabilitiesResponseResponse,
} from './CapabilitiesResponse';

/**
 * Envelope wrapping live platform capabilities.
 */
export interface CapabilitiesEnvelope {
  /** Live per-platform capability flags (Cloud PostHog fail-closed; self-host fail-open except gated X Ads). */
  data: CapabilitiesResponse;
}

/**
 * Cast schema for the CapabilitiesEnvelope model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const capabilitiesEnvelope = core.cast.identity<CapabilitiesEnvelope>();

/**
 * Cast schema for mapping API responses to the CapabilitiesEnvelope application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const capabilitiesEnvelopeResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: raw['data'] == null ? raw['data'] : capabilitiesResponseResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the CapabilitiesEnvelope application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const capabilitiesEnvelopeRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data: raw['data'] == null ? raw['data'] : capabilitiesResponseRequest.parse(raw['data']),
    };
  },
  ['data'],
);

import * as core from '../../core';
import { AdNetwork, adNetwork } from './AdNetwork';

/**
 * Human-session request to start an interactive paid ad account OAuth session.
 */
export interface CreateAdConnectSessionRequest {
  /** The ad network. */
  network: AdNetwork;
  profileId?: string;
  redirectUrl: string;
}

/**
 * Cast schema for the CreateAdConnectSessionRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createAdConnectSessionRequest = core.cast.identity<CreateAdConnectSessionRequest>();

/**
 * Cast schema for mapping API responses to the CreateAdConnectSessionRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createAdConnectSessionRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['network', 'profileId', 'redirectUrl']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      network: raw['network'],
      profileId: raw['profileId'],
      redirectUrl: raw['redirectUrl'],
    };
  },
  ['network', 'redirectUrl'],
);

/**
 * Cast schema for mapping the CreateAdConnectSessionRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createAdConnectSessionRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      network: raw['network'],
      profileId: raw['profileId'],
      redirectUrl: raw['redirectUrl'],
    };
  },
  ['network', 'redirectUrl'],
);

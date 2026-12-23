import * as core from '../../core';
import { AdNetwork, adNetwork } from './AdNetwork';
import { AdConnectSessionStatus, adConnectSessionStatus } from './AdConnectSessionStatus';

/**
 * Short-lived interactive paid ad account OAuth connect session.
 */
export interface AdConnectSession {
  connectUrl: string;
  expiresAt: string;
  id: string;
  /** The ad network. */
  network: AdNetwork;
  status: AdConnectSessionStatus;
}

export namespace AdConnectSession {
  export type Status = AdConnectSessionStatus;
  export const Status = AdConnectSessionStatus;
}

/**
 * Cast schema for the AdConnectSession model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const adConnectSession = core.cast.identity<AdConnectSession>();

/**
 * Cast schema for mapping API responses to the AdConnectSession application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const adConnectSessionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['connectUrl', 'expiresAt', 'id', 'network', 'status']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      connectUrl: raw['connectUrl'],
      expiresAt: raw['expiresAt'],
      id: raw['id'],
      network: raw['network'],
      status: raw['status'],
    };
  },
  ['connectUrl', 'expiresAt', 'id', 'network', 'status'],
);

/**
 * Cast schema for mapping the AdConnectSession application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const adConnectSessionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      connectUrl: raw['connectUrl'],
      expiresAt: raw['expiresAt'],
      id: raw['id'],
      network: raw['network'],
      status: raw['status'],
    };
  },
  ['connectUrl', 'expiresAt', 'id', 'network', 'status'],
);

import * as core from '../../core';
import {
  BlueskyConnectionCredentialsMode,
  blueskyConnectionCredentialsMode,
} from './BlueskyConnectionCredentialsMode';
import { BlueskyConnectionPlatform, blueskyConnectionPlatform } from './BlueskyConnectionPlatform';
import { BlueskyConnectionStatus, blueskyConnectionStatus } from './BlueskyConnectionStatus';

/**
 * Connected Bluesky account summary backed by encrypted TokenVault credentials.
 */
export interface BlueskyConnection {
  credentialsMode: BlueskyConnectionCredentialsMode;
  externalAccountId: string;
  handle: string;
  id: string;
  platform: BlueskyConnectionPlatform;
  profileId: string | null;
  serviceUrl: string;
  status: BlueskyConnectionStatus;
}

export namespace BlueskyConnection {
  export type CredentialsMode = BlueskyConnectionCredentialsMode;
  export const CredentialsMode = BlueskyConnectionCredentialsMode;
  export type Platform = BlueskyConnectionPlatform;
  export const Platform = BlueskyConnectionPlatform;
  export type Status = BlueskyConnectionStatus;
  export const Status = BlueskyConnectionStatus;
}

/**
 * Cast schema for the BlueskyConnection model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const blueskyConnection = core.cast.identity<BlueskyConnection>();

/**
 * Cast schema for mapping API responses to the BlueskyConnection application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const blueskyConnectionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'credentialsMode',
      'externalAccountId',
      'handle',
      'id',
      'platform',
      'profileId',
      'serviceUrl',
      'status',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      credentialsMode: raw['credentialsMode'],
      externalAccountId: raw['externalAccountId'],
      handle: raw['handle'],
      id: raw['id'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      serviceUrl: raw['serviceUrl'],
      status: raw['status'],
    };
  },
  [
    'credentialsMode',
    'externalAccountId',
    'handle',
    'id',
    'platform',
    'profileId',
    'serviceUrl',
    'status',
  ],
);

/**
 * Cast schema for mapping the BlueskyConnection application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const blueskyConnectionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      credentialsMode: raw['credentialsMode'],
      externalAccountId: raw['externalAccountId'],
      handle: raw['handle'],
      id: raw['id'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      serviceUrl: raw['serviceUrl'],
      status: raw['status'],
    };
  },
  [
    'credentialsMode',
    'externalAccountId',
    'handle',
    'id',
    'platform',
    'profileId',
    'serviceUrl',
    'status',
  ],
);

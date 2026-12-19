import * as core from '../../core';
import { SocialPlatform, socialPlatform } from './SocialPlatform';
import {
  GetFernRootResponseConnectionsValueStatus,
  getFernRootResponseConnectionsValueStatus,
} from './GetFernRootResponseConnectionsValueStatus';

export interface GetFernRootResponseConnectionsValue {
  displayName: string;
  handle: string;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  status: GetFernRootResponseConnectionsValueStatus;
  tokenExpiresAt: string | null;
  xAnalyticsOptIn: boolean;
}

export namespace GetFernRootResponseConnectionsValue {
  export type Status = GetFernRootResponseConnectionsValueStatus;
  export const Status = GetFernRootResponseConnectionsValueStatus;
}

/**
 * Cast schema for the GetFernRootResponseConnectionsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponseConnectionsValue =
  core.cast.identity<GetFernRootResponseConnectionsValue>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponseConnectionsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponseConnectionsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'displayName',
      'handle',
      'platform',
      'status',
      'tokenExpiresAt',
      'xAnalyticsOptIn',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      displayName: raw['displayName'],
      handle: raw['handle'],
      platform: raw['platform'],
      status: raw['status'],
      tokenExpiresAt: raw['tokenExpiresAt'],
      xAnalyticsOptIn: raw['xAnalyticsOptIn'],
    };
  },
  ['displayName', 'handle', 'platform', 'status', 'tokenExpiresAt', 'xAnalyticsOptIn'],
);

/**
 * Cast schema for mapping the GetFernRootResponseConnectionsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponseConnectionsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      displayName: raw['displayName'],
      handle: raw['handle'],
      platform: raw['platform'],
      status: raw['status'],
      tokenExpiresAt: raw['tokenExpiresAt'],
      xAnalyticsOptIn: raw['xAnalyticsOptIn'],
    };
  },
  ['displayName', 'handle', 'platform', 'status', 'tokenExpiresAt', 'xAnalyticsOptIn'],
);

import * as core from '../../../../core';
import { SocialLoginKind, socialLoginKind } from '../../../types/SocialLoginKind';
import { SocialPlatform, socialPlatform } from '../../../types/SocialPlatform';
import {
  GetConnectionsResponseConnectionsValueStatus,
  getConnectionsResponseConnectionsValueStatus,
} from './GetConnectionsResponseConnectionsValueStatus';

export interface GetConnectionsResponseConnectionsValue {
  displayName: string;
  handle: string;
  loginKind?: SocialLoginKind | null;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  profileId?: string;
  status: GetConnectionsResponseConnectionsValueStatus;
  tokenExpiresAt: string | null;
  xAnalyticsOptIn: boolean;
}

export namespace GetConnectionsResponseConnectionsValue {
  export type Status = GetConnectionsResponseConnectionsValueStatus;
  export const Status = GetConnectionsResponseConnectionsValueStatus;
}

/**
 * Cast schema for the GetConnectionsResponseConnectionsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getConnectionsResponseConnectionsValue =
  core.cast.identity<GetConnectionsResponseConnectionsValue>();

/**
 * Cast schema for mapping API responses to the GetConnectionsResponseConnectionsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getConnectionsResponseConnectionsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'displayName',
      'handle',
      'loginKind',
      'platform',
      'profileId',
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
      loginKind: raw['loginKind'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      status: raw['status'],
      tokenExpiresAt: raw['tokenExpiresAt'],
      xAnalyticsOptIn: raw['xAnalyticsOptIn'],
    };
  },
  ['displayName', 'handle', 'platform', 'status', 'tokenExpiresAt', 'xAnalyticsOptIn'],
);

/**
 * Cast schema for mapping the GetConnectionsResponseConnectionsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getConnectionsResponseConnectionsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      displayName: raw['displayName'],
      handle: raw['handle'],
      loginKind: raw['loginKind'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      status: raw['status'],
      tokenExpiresAt: raw['tokenExpiresAt'],
      xAnalyticsOptIn: raw['xAnalyticsOptIn'],
    };
  },
  ['displayName', 'handle', 'platform', 'status', 'tokenExpiresAt', 'xAnalyticsOptIn'],
);

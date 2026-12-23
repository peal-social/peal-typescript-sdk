import * as core from '../../core';
import { SocialLoginKind, socialLoginKind } from './SocialLoginKind';
import { SocialPlatform, socialPlatform } from './SocialPlatform';

export interface ConnectSocialAccountInput {
  displayName: string;
  externalAccountId: string;
  handle: string;
  loginKind: SocialLoginKind | null;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  profileId?: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  socialAccountId: string;
  tokenExpiresAt: string | null;
  vaultRef: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the ConnectSocialAccountInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const connectSocialAccountInput = core.cast.identity<ConnectSocialAccountInput>();

/**
 * Cast schema for mapping API responses to the ConnectSocialAccountInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const connectSocialAccountInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'displayName',
      'externalAccountId',
      'handle',
      'loginKind',
      'platform',
      'profileId',
      'socialAccountId',
      'tokenExpiresAt',
      'vaultRef',
      'workspaceId',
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
      externalAccountId: raw['externalAccountId'],
      handle: raw['handle'],
      loginKind: raw['loginKind'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      socialAccountId: raw['socialAccountId'],
      tokenExpiresAt: raw['tokenExpiresAt'],
      vaultRef: raw['vaultRef'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'displayName',
    'externalAccountId',
    'handle',
    'loginKind',
    'platform',
    'socialAccountId',
    'tokenExpiresAt',
    'vaultRef',
    'workspaceId',
  ],
);

/**
 * Cast schema for mapping the ConnectSocialAccountInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const connectSocialAccountInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      displayName: raw['displayName'],
      externalAccountId: raw['externalAccountId'],
      handle: raw['handle'],
      loginKind: raw['loginKind'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      socialAccountId: raw['socialAccountId'],
      tokenExpiresAt: raw['tokenExpiresAt'],
      vaultRef: raw['vaultRef'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'displayName',
    'externalAccountId',
    'handle',
    'loginKind',
    'platform',
    'socialAccountId',
    'tokenExpiresAt',
    'vaultRef',
    'workspaceId',
  ],
);

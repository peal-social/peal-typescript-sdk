import * as core from '../../core';
import { AdNetwork, adNetwork } from './AdNetwork';
import { SocialPlatform, socialPlatform } from './SocialPlatform';

export interface CreateConnectLinkInput {
  allowedAdNetworks: AdNetwork[];
  allowedPlatforms: SocialPlatform[];
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  connectLinkId: string;
  expiresAt: string;
  label: string;
  maxUses: number;
  tokenDigest: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the CreateConnectLinkInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createConnectLinkInput = core.cast.identity<CreateConnectLinkInput>();

/**
 * Cast schema for mapping API responses to the CreateConnectLinkInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createConnectLinkInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'allowedAdNetworks',
      'allowedPlatforms',
      'connectLinkId',
      'expiresAt',
      'label',
      'maxUses',
      'tokenDigest',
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
      allowedAdNetworks: raw['allowedAdNetworks'],
      allowedPlatforms: raw['allowedPlatforms'],
      connectLinkId: raw['connectLinkId'],
      expiresAt: raw['expiresAt'],
      label: raw['label'],
      maxUses: raw['maxUses'],
      tokenDigest: raw['tokenDigest'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'allowedAdNetworks',
    'allowedPlatforms',
    'connectLinkId',
    'expiresAt',
    'label',
    'maxUses',
    'tokenDigest',
    'workspaceId',
  ],
);

/**
 * Cast schema for mapping the CreateConnectLinkInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createConnectLinkInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      allowedAdNetworks: raw['allowedAdNetworks'],
      allowedPlatforms: raw['allowedPlatforms'],
      connectLinkId: raw['connectLinkId'],
      expiresAt: raw['expiresAt'],
      label: raw['label'],
      maxUses: raw['maxUses'],
      tokenDigest: raw['tokenDigest'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'allowedAdNetworks',
    'allowedPlatforms',
    'connectLinkId',
    'expiresAt',
    'label',
    'maxUses',
    'tokenDigest',
    'workspaceId',
  ],
);

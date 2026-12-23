import * as core from '../../core';
import { CredentialsMode, credentialsMode } from './CredentialsMode';
import { PlatformCapabilityState, platformCapabilityState } from './PlatformCapabilityState';

/**
 * Live capability status, API version, and credential modes for a social platform.
 */
export interface SocialPlatformCapability {
  analyticsOptInDefault?: boolean;
  apiVersion: string;
  credentialsModesSupported: CredentialsMode[];
  /** Platform availability state: `ga_cloud`, `beta_testers`, `byo_only` (bring-your-own OAuth app), or `disabled`. */
  flagState: PlatformCapabilityState;
  requiresHumanApprovalOnApiPublish?: boolean;
}

/**
 * Cast schema for the SocialPlatformCapability model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const socialPlatformCapability = core.cast.identity<SocialPlatformCapability>();

/**
 * Cast schema for mapping API responses to the SocialPlatformCapability application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const socialPlatformCapabilityResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'analyticsOptInDefault',
      'apiVersion',
      'credentialsModesSupported',
      'flagState',
      'requiresHumanApprovalOnApiPublish',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      analyticsOptInDefault: raw['analyticsOptInDefault'],
      apiVersion: raw['apiVersion'],
      credentialsModesSupported: raw['credentialsModesSupported'],
      flagState: raw['flagState'],
      requiresHumanApprovalOnApiPublish: raw['requiresHumanApprovalOnApiPublish'],
    };
  },
  ['apiVersion', 'credentialsModesSupported', 'flagState'],
);

/**
 * Cast schema for mapping the SocialPlatformCapability application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const socialPlatformCapabilityRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      analyticsOptInDefault: raw['analyticsOptInDefault'],
      apiVersion: raw['apiVersion'],
      credentialsModesSupported: raw['credentialsModesSupported'],
      flagState: raw['flagState'],
      requiresHumanApprovalOnApiPublish: raw['requiresHumanApprovalOnApiPublish'],
    };
  },
  ['apiVersion', 'credentialsModesSupported', 'flagState'],
);

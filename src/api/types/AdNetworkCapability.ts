import * as core from '../../core';
import { PlatformCapabilityState, platformCapabilityState } from './PlatformCapabilityState';
import {
  AdNetworkCapabilityPausedByDefault,
  adNetworkCapabilityPausedByDefault,
} from './AdNetworkCapabilityPausedByDefault';

/**
 * Live capability status, API version, and safety defaults for a paid ad network.
 */
export interface AdNetworkCapability {
  apiVersion: string;
  developerTokenRequired?: boolean;
  /** Platform availability state: `ga_cloud`, `beta_testers`, `byo_only` (bring-your-own OAuth app), or `disabled`. */
  flagState: PlatformCapabilityState;
  nativeDryRun: boolean;
  pausedByDefault: AdNetworkCapabilityPausedByDefault;
  reason?: string;
}

export namespace AdNetworkCapability {
  export type PausedByDefault = AdNetworkCapabilityPausedByDefault;
}

/**
 * Cast schema for the AdNetworkCapability model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const adNetworkCapability = core.cast.identity<AdNetworkCapability>();

/**
 * Cast schema for mapping API responses to the AdNetworkCapability application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const adNetworkCapabilityResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'apiVersion',
      'developerTokenRequired',
      'flagState',
      'nativeDryRun',
      'pausedByDefault',
      'reason',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      apiVersion: raw['apiVersion'],
      developerTokenRequired: raw['developerTokenRequired'],
      flagState: raw['flagState'],
      nativeDryRun: raw['nativeDryRun'],
      pausedByDefault: raw['pausedByDefault'],
      reason: raw['reason'],
    };
  },
  ['apiVersion', 'flagState', 'nativeDryRun', 'pausedByDefault'],
);

/**
 * Cast schema for mapping the AdNetworkCapability application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const adNetworkCapabilityRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      apiVersion: raw['apiVersion'],
      developerTokenRequired: raw['developerTokenRequired'],
      flagState: raw['flagState'],
      nativeDryRun: raw['nativeDryRun'],
      pausedByDefault: raw['pausedByDefault'],
      reason: raw['reason'],
    };
  },
  ['apiVersion', 'flagState', 'nativeDryRun', 'pausedByDefault'],
);

import * as core from '../../core';
import {
  TargetOptions,
  targetOptions,
  targetOptionsRequest,
  targetOptionsResponse,
} from './TargetOptions';
import {
  GetFernRootResponsePostsValueTargetsItemOverridePartsItem,
  getFernRootResponsePostsValueTargetsItemOverridePartsItem,
  getFernRootResponsePostsValueTargetsItemOverridePartsItemRequest,
  getFernRootResponsePostsValueTargetsItemOverridePartsItemResponse,
} from './GetFernRootResponsePostsValueTargetsItemOverridePartsItem';
import { SocialPlatform, socialPlatform } from './SocialPlatform';
import { GetFernRootResponsePostsValueTargetsItemOverrideParts } from './GetFernRootResponsePostsValueTargetsItemOverrideParts';

export interface GetFernRootResponsePostsValueTargetsItem {
  /** Platform-specific publishing options for any of Peal's 8 V1 social platforms. */
  options?: TargetOptions;
  overrideParts?: GetFernRootResponsePostsValueTargetsItemOverridePartsItem[];
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  socialAccountId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  targetId: string;
}

export namespace GetFernRootResponsePostsValueTargetsItem {
  export type OverrideParts = GetFernRootResponsePostsValueTargetsItemOverrideParts;
  export namespace OverrideParts {
    export type Item = GetFernRootResponsePostsValueTargetsItemOverridePartsItem;
  }
}

/**
 * Cast schema for the GetFernRootResponsePostsValueTargetsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponsePostsValueTargetsItem =
  core.cast.identity<GetFernRootResponsePostsValueTargetsItem>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponsePostsValueTargetsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponsePostsValueTargetsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'options',
      'overrideParts',
      'platform',
      'socialAccountId',
      'targetId',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      options: raw['options'],
      overrideParts: Array.isArray(raw['overrideParts'])
        ? (raw['overrideParts'] as any[]).map((v: any) =>
            v == null
              ? v
              : getFernRootResponsePostsValueTargetsItemOverridePartsItemResponse.parse(v),
          )
        : (raw['overrideParts'] as any),
      platform: raw['platform'],
      socialAccountId: raw['socialAccountId'],
      targetId: raw['targetId'],
    };
  },
  ['platform', 'socialAccountId', 'targetId'],
);

/**
 * Cast schema for mapping the GetFernRootResponsePostsValueTargetsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponsePostsValueTargetsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      options: raw['options'],
      overrideParts: Array.isArray(raw['overrideParts'])
        ? (raw['overrideParts'] as any[]).map((v: any) =>
            v == null
              ? v
              : getFernRootResponsePostsValueTargetsItemOverridePartsItemRequest.parse(v),
          )
        : (raw['overrideParts'] as any),
      platform: raw['platform'],
      socialAccountId: raw['socialAccountId'],
      targetId: raw['targetId'],
    };
  },
  ['platform', 'socialAccountId', 'targetId'],
);

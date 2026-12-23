import * as core from '../../core';
import {
  TargetOptions,
  targetOptions,
  targetOptionsRequest,
  targetOptionsResponse,
} from './TargetOptions';
import {
  UpdatePostInputTargetsItemOverridePartsItem,
  updatePostInputTargetsItemOverridePartsItem,
  updatePostInputTargetsItemOverridePartsItemRequest,
  updatePostInputTargetsItemOverridePartsItemResponse,
} from './UpdatePostInputTargetsItemOverridePartsItem';
import { SocialPlatform, socialPlatform } from './SocialPlatform';
import { UpdatePostInputTargetsItemOverrideParts } from './UpdatePostInputTargetsItemOverrideParts';

export interface UpdatePostInputTargetsItem {
  firstComment?: string;
  /** Platform-specific publishing options for any of Peal's 8 social platforms. */
  options?: TargetOptions;
  overrideParts?: UpdatePostInputTargetsItemOverridePartsItem[];
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  socialAccountId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  targetId: string;
}

export namespace UpdatePostInputTargetsItem {
  export type OverrideParts = UpdatePostInputTargetsItemOverrideParts;
  export namespace OverrideParts {
    export type Item = UpdatePostInputTargetsItemOverridePartsItem;
  }
}

/**
 * Cast schema for the UpdatePostInputTargetsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const updatePostInputTargetsItem = core.cast.identity<UpdatePostInputTargetsItem>();

/**
 * Cast schema for mapping API responses to the UpdatePostInputTargetsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const updatePostInputTargetsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'firstComment',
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
      firstComment: raw['firstComment'],
      options: raw['options'],
      overrideParts: Array.isArray(raw['overrideParts'])
        ? (raw['overrideParts'] as any[]).map((v: any) =>
            v == null ? v : updatePostInputTargetsItemOverridePartsItemResponse.parse(v),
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
 * Cast schema for mapping the UpdatePostInputTargetsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const updatePostInputTargetsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      firstComment: raw['firstComment'],
      options: raw['options'],
      overrideParts: Array.isArray(raw['overrideParts'])
        ? (raw['overrideParts'] as any[]).map((v: any) =>
            v == null ? v : updatePostInputTargetsItemOverridePartsItemRequest.parse(v),
          )
        : (raw['overrideParts'] as any),
      platform: raw['platform'],
      socialAccountId: raw['socialAccountId'],
      targetId: raw['targetId'],
    };
  },
  ['platform', 'socialAccountId', 'targetId'],
);

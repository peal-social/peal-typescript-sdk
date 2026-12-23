import * as core from '../../../../core';
import {
  TargetOptions,
  targetOptions,
  targetOptionsRequest,
  targetOptionsResponse,
} from '../../../types/TargetOptions';
import {
  GetPostsResponsePostsValueTargetsItemOverridePartsItem,
  getPostsResponsePostsValueTargetsItemOverridePartsItem,
  getPostsResponsePostsValueTargetsItemOverridePartsItemRequest,
  getPostsResponsePostsValueTargetsItemOverridePartsItemResponse,
} from './GetPostsResponsePostsValueTargetsItemOverridePartsItem';
import { SocialPlatform, socialPlatform } from '../../../types/SocialPlatform';
import {
  GetPostsResponsePostsValueTargetsItemStatus,
  getPostsResponsePostsValueTargetsItemStatus,
} from './GetPostsResponsePostsValueTargetsItemStatus';
import { GetPostsResponsePostsValueTargetsItemOverrideParts } from '../../../types/GetPostsResponsePostsValueTargetsItemOverrideParts';

export interface GetPostsResponsePostsValueTargetsItem {
  firstComment?: string;
  /** Platform-specific publishing options for any of Peal's 8 social platforms. */
  options?: TargetOptions;
  overrideParts?: GetPostsResponsePostsValueTargetsItemOverridePartsItem[];
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  socialAccountId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  targetId: string;
  status?: GetPostsResponsePostsValueTargetsItemStatus;
}

export namespace GetPostsResponsePostsValueTargetsItem {
  export type OverrideParts = GetPostsResponsePostsValueTargetsItemOverrideParts;
  export namespace OverrideParts {
    export type Item = GetPostsResponsePostsValueTargetsItemOverridePartsItem;
  }
  export type Status = GetPostsResponsePostsValueTargetsItemStatus;
  export const Status = GetPostsResponsePostsValueTargetsItemStatus;
}

/**
 * Cast schema for the GetPostsResponsePostsValueTargetsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getPostsResponsePostsValueTargetsItem =
  core.cast.identity<GetPostsResponsePostsValueTargetsItem>();

/**
 * Cast schema for mapping API responses to the GetPostsResponsePostsValueTargetsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getPostsResponsePostsValueTargetsItemResponse = core.cast.object(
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
      firstComment: raw['firstComment'],
      options: raw['options'],
      overrideParts: Array.isArray(raw['overrideParts'])
        ? (raw['overrideParts'] as any[]).map((v: any) =>
            v == null ? v : getPostsResponsePostsValueTargetsItemOverridePartsItemResponse.parse(v),
          )
        : (raw['overrideParts'] as any),
      platform: raw['platform'],
      socialAccountId: raw['socialAccountId'],
      targetId: raw['targetId'],
      status: raw['status'],
    };
  },
  ['platform', 'socialAccountId', 'targetId'],
);

/**
 * Cast schema for mapping the GetPostsResponsePostsValueTargetsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getPostsResponsePostsValueTargetsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      firstComment: raw['firstComment'],
      options: raw['options'],
      overrideParts: Array.isArray(raw['overrideParts'])
        ? (raw['overrideParts'] as any[]).map((v: any) =>
            v == null ? v : getPostsResponsePostsValueTargetsItemOverridePartsItemRequest.parse(v),
          )
        : (raw['overrideParts'] as any),
      platform: raw['platform'],
      socialAccountId: raw['socialAccountId'],
      targetId: raw['targetId'],
      status: raw['status'],
    };
  },
  ['platform', 'socialAccountId', 'targetId'],
);

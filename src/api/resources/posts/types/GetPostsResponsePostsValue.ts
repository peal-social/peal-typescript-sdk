import * as core from '../../../../core';
import {
  GetPostsResponsePostsValuePartsItem,
  getPostsResponsePostsValuePartsItem,
  getPostsResponsePostsValuePartsItemRequest,
  getPostsResponsePostsValuePartsItemResponse,
} from './GetPostsResponsePostsValuePartsItem';
import {
  GetPostsResponsePostsValueStatus,
  getPostsResponsePostsValueStatus,
} from './GetPostsResponsePostsValueStatus';
import {
  GetPostsResponsePostsValueTargetsItem,
  getPostsResponsePostsValueTargetsItem,
  getPostsResponsePostsValueTargetsItemRequest,
  getPostsResponsePostsValueTargetsItemResponse,
} from './GetPostsResponsePostsValueTargetsItem';
import { GetPostsResponsePostsValueParts } from '../../../types/GetPostsResponsePostsValueParts';
import { GetPostsResponsePostsValueTargets } from '../../../types/GetPostsResponsePostsValueTargets';
import { GetPostsResponsePostsValueTargetsItemOverrideParts } from '../../../types/GetPostsResponsePostsValueTargetsItemOverrideParts';
import { GetPostsResponsePostsValueTargetsItemOverridePartsItem } from './GetPostsResponsePostsValueTargetsItemOverridePartsItem';
import { GetPostsResponsePostsValueTargetsItemStatus } from './GetPostsResponsePostsValueTargetsItemStatus';

export interface GetPostsResponsePostsValue {
  partCount: number;
  parts?: GetPostsResponsePostsValuePartsItem[];
  previewText: string;
  publishedAt?: string | null;
  scheduledAt: string | null;
  status: GetPostsResponsePostsValueStatus;
  targetCount: number;
  targets?: GetPostsResponsePostsValueTargetsItem[];
  timeZone?: string | null;
  /** Internal title shown in Peal and on client review links. Never published to a platform. Omit on update to keep the current title; send an empty string to clear it. */
  title?: string;
}

export namespace GetPostsResponsePostsValue {
  export type Parts = GetPostsResponsePostsValueParts;
  export namespace Parts {
    export type Item = GetPostsResponsePostsValuePartsItem;
  }
  export type Status = GetPostsResponsePostsValueStatus;
  export const Status = GetPostsResponsePostsValueStatus;
  export type Targets = GetPostsResponsePostsValueTargets;
  export namespace Targets {
    export type Item = GetPostsResponsePostsValueTargetsItem;
    export namespace Item {
      export type OverrideParts = GetPostsResponsePostsValueTargetsItemOverrideParts;
      export namespace OverrideParts {
        export type Item = GetPostsResponsePostsValueTargetsItemOverridePartsItem;
      }
      export type Status = GetPostsResponsePostsValueTargetsItemStatus;
      export const Status = GetPostsResponsePostsValueTargetsItemStatus;
    }
  }
}

/**
 * Cast schema for the GetPostsResponsePostsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getPostsResponsePostsValue = core.cast.identity<GetPostsResponsePostsValue>();

/**
 * Cast schema for mapping API responses to the GetPostsResponsePostsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getPostsResponsePostsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'partCount',
      'parts',
      'previewText',
      'publishedAt',
      'scheduledAt',
      'status',
      'targetCount',
      'targets',
      'timeZone',
      'title',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      partCount: raw['partCount'],
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : getPostsResponsePostsValuePartsItemResponse.parse(v),
          )
        : (raw['parts'] as any),
      previewText: raw['previewText'],
      publishedAt: raw['publishedAt'],
      scheduledAt: raw['scheduledAt'],
      status: raw['status'],
      targetCount: raw['targetCount'],
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : getPostsResponsePostsValueTargetsItemResponse.parse(v),
          )
        : (raw['targets'] as any),
      timeZone: raw['timeZone'],
      title: raw['title'],
    };
  },
  ['partCount', 'previewText', 'scheduledAt', 'status', 'targetCount'],
);

/**
 * Cast schema for mapping the GetPostsResponsePostsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getPostsResponsePostsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      partCount: raw['partCount'],
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : getPostsResponsePostsValuePartsItemRequest.parse(v),
          )
        : (raw['parts'] as any),
      previewText: raw['previewText'],
      publishedAt: raw['publishedAt'],
      scheduledAt: raw['scheduledAt'],
      status: raw['status'],
      targetCount: raw['targetCount'],
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : getPostsResponsePostsValueTargetsItemRequest.parse(v),
          )
        : (raw['targets'] as any),
      timeZone: raw['timeZone'],
      title: raw['title'],
    };
  },
  ['partCount', 'previewText', 'scheduledAt', 'status', 'targetCount'],
);

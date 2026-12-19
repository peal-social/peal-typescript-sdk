import * as core from '../../core';
import {
  GetFernRootResponsePostsValuePartsItem,
  getFernRootResponsePostsValuePartsItem,
  getFernRootResponsePostsValuePartsItemRequest,
  getFernRootResponsePostsValuePartsItemResponse,
} from './GetFernRootResponsePostsValuePartsItem';
import {
  GetFernRootResponsePostsValueStatus,
  getFernRootResponsePostsValueStatus,
} from './GetFernRootResponsePostsValueStatus';
import {
  GetFernRootResponsePostsValueTargetsItem,
  getFernRootResponsePostsValueTargetsItem,
  getFernRootResponsePostsValueTargetsItemRequest,
  getFernRootResponsePostsValueTargetsItemResponse,
} from './GetFernRootResponsePostsValueTargetsItem';
import { GetFernRootResponsePostsValueParts } from './GetFernRootResponsePostsValueParts';
import { GetFernRootResponsePostsValueTargets } from './GetFernRootResponsePostsValueTargets';
import { GetFernRootResponsePostsValueTargetsItemOverrideParts } from './GetFernRootResponsePostsValueTargetsItemOverrideParts';
import { GetFernRootResponsePostsValueTargetsItemOverridePartsItem } from './GetFernRootResponsePostsValueTargetsItemOverridePartsItem';

export interface GetFernRootResponsePostsValue {
  partCount: number;
  parts?: GetFernRootResponsePostsValuePartsItem[];
  previewText: string;
  scheduledAt: string | null;
  status: GetFernRootResponsePostsValueStatus;
  targetCount: number;
  targets?: GetFernRootResponsePostsValueTargetsItem[];
  timeZone?: string | null;
}

export namespace GetFernRootResponsePostsValue {
  export type Parts = GetFernRootResponsePostsValueParts;
  export namespace Parts {
    export type Item = GetFernRootResponsePostsValuePartsItem;
  }
  export type Status = GetFernRootResponsePostsValueStatus;
  export const Status = GetFernRootResponsePostsValueStatus;
  export type Targets = GetFernRootResponsePostsValueTargets;
  export namespace Targets {
    export type Item = GetFernRootResponsePostsValueTargetsItem;
    export namespace Item {
      export type OverrideParts = GetFernRootResponsePostsValueTargetsItemOverrideParts;
      export namespace OverrideParts {
        export type Item = GetFernRootResponsePostsValueTargetsItemOverridePartsItem;
      }
    }
  }
}

/**
 * Cast schema for the GetFernRootResponsePostsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponsePostsValue = core.cast.identity<GetFernRootResponsePostsValue>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponsePostsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponsePostsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'partCount',
      'parts',
      'previewText',
      'scheduledAt',
      'status',
      'targetCount',
      'targets',
      'timeZone',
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
            v == null ? v : getFernRootResponsePostsValuePartsItemResponse.parse(v),
          )
        : (raw['parts'] as any),
      previewText: raw['previewText'],
      scheduledAt: raw['scheduledAt'],
      status: raw['status'],
      targetCount: raw['targetCount'],
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : getFernRootResponsePostsValueTargetsItemResponse.parse(v),
          )
        : (raw['targets'] as any),
      timeZone: raw['timeZone'],
    };
  },
  ['partCount', 'previewText', 'scheduledAt', 'status', 'targetCount'],
);

/**
 * Cast schema for mapping the GetFernRootResponsePostsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponsePostsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      partCount: raw['partCount'],
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : getFernRootResponsePostsValuePartsItemRequest.parse(v),
          )
        : (raw['parts'] as any),
      previewText: raw['previewText'],
      scheduledAt: raw['scheduledAt'],
      status: raw['status'],
      targetCount: raw['targetCount'],
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : getFernRootResponsePostsValueTargetsItemRequest.parse(v),
          )
        : (raw['targets'] as any),
      timeZone: raw['timeZone'],
    };
  },
  ['partCount', 'previewText', 'scheduledAt', 'status', 'targetCount'],
);

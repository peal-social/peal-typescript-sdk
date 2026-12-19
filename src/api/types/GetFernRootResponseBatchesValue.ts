import * as core from '../../core';
import {
  GetFernRootResponseBatchesValueStatus,
  getFernRootResponseBatchesValueStatus,
} from './GetFernRootResponseBatchesValueStatus';

export interface GetFernRootResponseBatchesValue {
  decidedCount: number;
  expiresAt: string;
  postCount: number;
  status: GetFernRootResponseBatchesValueStatus;
  title: string;
}

export namespace GetFernRootResponseBatchesValue {
  export type Status = GetFernRootResponseBatchesValueStatus;
  export const Status = GetFernRootResponseBatchesValueStatus;
}

/**
 * Cast schema for the GetFernRootResponseBatchesValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponseBatchesValue =
  core.cast.identity<GetFernRootResponseBatchesValue>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponseBatchesValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponseBatchesValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'decidedCount',
      'expiresAt',
      'postCount',
      'status',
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
      decidedCount: raw['decidedCount'],
      expiresAt: raw['expiresAt'],
      postCount: raw['postCount'],
      status: raw['status'],
      title: raw['title'],
    };
  },
  ['decidedCount', 'expiresAt', 'postCount', 'status', 'title'],
);

/**
 * Cast schema for mapping the GetFernRootResponseBatchesValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponseBatchesValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      decidedCount: raw['decidedCount'],
      expiresAt: raw['expiresAt'],
      postCount: raw['postCount'],
      status: raw['status'],
      title: raw['title'],
    };
  },
  ['decidedCount', 'expiresAt', 'postCount', 'status', 'title'],
);

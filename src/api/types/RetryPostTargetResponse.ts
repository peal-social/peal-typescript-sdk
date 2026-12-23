import * as core from '../../core';
import {
  RetryPostTargetResponseStatus,
  retryPostTargetResponseStatus,
} from './RetryPostTargetResponseStatus';

/**
 * Queued retry confirmation for a single failed delivery target.
 */
export interface RetryPostTargetResponse {
  postId: string;
  status: RetryPostTargetResponseStatus;
  targetId: string;
}

export namespace RetryPostTargetResponse {
  export type Status = RetryPostTargetResponseStatus;
  export const Status = RetryPostTargetResponseStatus;
}

/**
 * Cast schema for the RetryPostTargetResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const retryPostTargetResponse = core.cast.identity<RetryPostTargetResponse>();

/**
 * Cast schema for mapping API responses to the RetryPostTargetResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const retryPostTargetResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['postId', 'status', 'targetId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, postId: raw['postId'], status: raw['status'], targetId: raw['targetId'] };
  },
  ['postId', 'status', 'targetId'],
);

/**
 * Cast schema for mapping the RetryPostTargetResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const retryPostTargetResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { postId: raw['postId'], status: raw['status'], targetId: raw['targetId'] };
  },
  ['postId', 'status', 'targetId'],
);

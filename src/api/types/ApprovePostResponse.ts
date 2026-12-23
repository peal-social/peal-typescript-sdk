import * as core from '../../core';
import { ApprovePostResponseStatus, approvePostResponseStatus } from './ApprovePostResponseStatus';

/**
 * Interactive human approval confirmation for a YouTube or review-gated post.
 */
export interface ApprovePostResponse {
  approvedBy: string;
  postId: string;
  status: ApprovePostResponseStatus;
}

export namespace ApprovePostResponse {
  export type Status = ApprovePostResponseStatus;
  export const Status = ApprovePostResponseStatus;
}

/**
 * Cast schema for the ApprovePostResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const approvePostResponse = core.cast.identity<ApprovePostResponse>();

/**
 * Cast schema for mapping API responses to the ApprovePostResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const approvePostResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['approvedBy', 'postId', 'status']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      approvedBy: raw['approvedBy'],
      postId: raw['postId'],
      status: raw['status'],
    };
  },
  ['approvedBy', 'postId', 'status'],
);

/**
 * Cast schema for mapping the ApprovePostResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const approvePostResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { approvedBy: raw['approvedBy'], postId: raw['postId'], status: raw['status'] };
  },
  ['approvedBy', 'postId', 'status'],
);

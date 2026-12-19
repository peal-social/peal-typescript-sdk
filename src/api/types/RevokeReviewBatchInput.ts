import * as core from '../../core';

export interface RevokeReviewBatchInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  reviewBatchId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the RevokeReviewBatchInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const revokeReviewBatchInput = core.cast.identity<RevokeReviewBatchInput>();

/**
 * Cast schema for mapping API responses to the RevokeReviewBatchInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const revokeReviewBatchInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['reviewBatchId', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, reviewBatchId: raw['reviewBatchId'], workspaceId: raw['workspaceId'] };
  },
  ['reviewBatchId', 'workspaceId'],
);

/**
 * Cast schema for mapping the RevokeReviewBatchInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const revokeReviewBatchInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { reviewBatchId: raw['reviewBatchId'], workspaceId: raw['workspaceId'] };
  },
  ['reviewBatchId', 'workspaceId'],
);

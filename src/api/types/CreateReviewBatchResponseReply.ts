import * as core from '../../core';

export interface CreateReviewBatchResponseReply {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  reviewBatchId: string;
}

/**
 * Cast schema for the CreateReviewBatchResponseReply model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createReviewBatchResponseReply = core.cast.identity<CreateReviewBatchResponseReply>();

/**
 * Cast schema for mapping API responses to the CreateReviewBatchResponseReply application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createReviewBatchResponseReplyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['reviewBatchId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, reviewBatchId: raw['reviewBatchId'] };
  },
  ['reviewBatchId'],
);

/**
 * Cast schema for mapping the CreateReviewBatchResponseReply application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createReviewBatchResponseReplyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { reviewBatchId: raw['reviewBatchId'] };
  },
  ['reviewBatchId'],
);

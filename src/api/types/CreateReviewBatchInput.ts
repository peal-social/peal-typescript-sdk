import * as core from '../../core';

export interface CreateReviewBatchInput {
  expiresAt: string;
  postIds: string[];
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  reviewBatchId: string;
  title: string;
  tokenDigest: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the CreateReviewBatchInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createReviewBatchInput = core.cast.identity<CreateReviewBatchInput>();

/**
 * Cast schema for mapping API responses to the CreateReviewBatchInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createReviewBatchInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'expiresAt',
      'postIds',
      'reviewBatchId',
      'title',
      'tokenDigest',
      'workspaceId',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      expiresAt: raw['expiresAt'],
      postIds: raw['postIds'],
      reviewBatchId: raw['reviewBatchId'],
      title: raw['title'],
      tokenDigest: raw['tokenDigest'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['expiresAt', 'postIds', 'reviewBatchId', 'title', 'tokenDigest', 'workspaceId'],
);

/**
 * Cast schema for mapping the CreateReviewBatchInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createReviewBatchInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      expiresAt: raw['expiresAt'],
      postIds: raw['postIds'],
      reviewBatchId: raw['reviewBatchId'],
      title: raw['title'],
      tokenDigest: raw['tokenDigest'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['expiresAt', 'postIds', 'reviewBatchId', 'title', 'tokenDigest', 'workspaceId'],
);

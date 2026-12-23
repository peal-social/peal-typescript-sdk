import * as core from '../../core';
import { ReviewPostInputDecision, reviewPostInputDecision } from './ReviewPostInputDecision';

export interface ReviewPostInput {
  comment: string | null;
  decision: ReviewPostInputDecision;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  postId: string;
  reviewerName: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

export namespace ReviewPostInput {
  export type Decision = ReviewPostInputDecision;
  export const Decision = ReviewPostInputDecision;
}

/**
 * Cast schema for the ReviewPostInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const reviewPostInput = core.cast.identity<ReviewPostInput>();

/**
 * Cast schema for mapping API responses to the ReviewPostInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const reviewPostInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'comment',
      'decision',
      'postId',
      'reviewerName',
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
      comment: raw['comment'],
      decision: raw['decision'],
      postId: raw['postId'],
      reviewerName: raw['reviewerName'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['comment', 'decision', 'postId', 'reviewerName', 'workspaceId'],
);

/**
 * Cast schema for mapping the ReviewPostInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const reviewPostInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      comment: raw['comment'],
      decision: raw['decision'],
      postId: raw['postId'],
      reviewerName: raw['reviewerName'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['comment', 'decision', 'postId', 'reviewerName', 'workspaceId'],
);

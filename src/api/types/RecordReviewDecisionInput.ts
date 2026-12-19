import * as core from '../../core';
import {
  RecordReviewDecisionInputDecision,
  recordReviewDecisionInputDecision,
} from './RecordReviewDecisionInputDecision';

export interface RecordReviewDecisionInput {
  comment: string | null;
  decision: RecordReviewDecisionInputDecision;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  postId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  reviewBatchId: string;
  reviewerName: string;
  tokenDigest: string | null;
}

export namespace RecordReviewDecisionInput {
  export type Decision = RecordReviewDecisionInputDecision;
  export const Decision = RecordReviewDecisionInputDecision;
}

/**
 * Cast schema for the RecordReviewDecisionInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const recordReviewDecisionInput = core.cast.identity<RecordReviewDecisionInput>();

/**
 * Cast schema for mapping API responses to the RecordReviewDecisionInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const recordReviewDecisionInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'comment',
      'decision',
      'postId',
      'reviewBatchId',
      'reviewerName',
      'tokenDigest',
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
      reviewBatchId: raw['reviewBatchId'],
      reviewerName: raw['reviewerName'],
      tokenDigest: raw['tokenDigest'],
    };
  },
  ['comment', 'decision', 'postId', 'reviewBatchId', 'reviewerName', 'tokenDigest'],
);

/**
 * Cast schema for mapping the RecordReviewDecisionInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const recordReviewDecisionInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      comment: raw['comment'],
      decision: raw['decision'],
      postId: raw['postId'],
      reviewBatchId: raw['reviewBatchId'],
      reviewerName: raw['reviewerName'],
      tokenDigest: raw['tokenDigest'],
    };
  },
  ['comment', 'decision', 'postId', 'reviewBatchId', 'reviewerName', 'tokenDigest'],
);

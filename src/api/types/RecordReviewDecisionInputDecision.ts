import * as core from '../../core';

export const RecordReviewDecisionInputDecision = {
  Approved: 'approved',
  ChangesRequested: 'changesRequested',
} as const;

export type RecordReviewDecisionInputDecision =
  (typeof RecordReviewDecisionInputDecision)[keyof typeof RecordReviewDecisionInputDecision];

export const recordReviewDecisionInputDecision =
  core.cast.identity<RecordReviewDecisionInputDecision>();

import * as core from '../../core';

export const ReviewPostInputDecision = {
  Approved: 'approved',
  ChangesRequested: 'changesRequested',
} as const;

export type ReviewPostInputDecision =
  (typeof ReviewPostInputDecision)[keyof typeof ReviewPostInputDecision];

export const reviewPostInputDecision = core.cast.identity<ReviewPostInputDecision>();

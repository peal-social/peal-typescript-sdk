import * as core from '../../../../core';

export const GetReviewsResponseBatchesValueStatus = {
  Open: 'open',
  Completed: 'completed',
  Revoked: 'revoked',
} as const;

export type GetReviewsResponseBatchesValueStatus =
  (typeof GetReviewsResponseBatchesValueStatus)[keyof typeof GetReviewsResponseBatchesValueStatus];

export const getReviewsResponseBatchesValueStatus =
  core.cast.identity<GetReviewsResponseBatchesValueStatus>();

import * as core from '../../core';

export const GetFernRootResponseBatchesValueStatus = {
  Open: 'open',
  Completed: 'completed',
  Revoked: 'revoked',
} as const;

export type GetFernRootResponseBatchesValueStatus =
  (typeof GetFernRootResponseBatchesValueStatus)[keyof typeof GetFernRootResponseBatchesValueStatus];

export const getFernRootResponseBatchesValueStatus =
  core.cast.identity<GetFernRootResponseBatchesValueStatus>();

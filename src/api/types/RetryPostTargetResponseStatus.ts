import * as core from '../../core';

export const RetryPostTargetResponseStatus = {
  Queued: 'queued',
} as const;

export type RetryPostTargetResponseStatus =
  (typeof RetryPostTargetResponseStatus)[keyof typeof RetryPostTargetResponseStatus];

export const retryPostTargetResponseStatus = core.cast.identity<RetryPostTargetResponseStatus>();

import * as core from '../../core';

export const ApprovePostResponseStatus = {
  Approved: 'approved',
} as const;

export type ApprovePostResponseStatus =
  (typeof ApprovePostResponseStatus)[keyof typeof ApprovePostResponseStatus];

export const approvePostResponseStatus = core.cast.identity<ApprovePostResponseStatus>();

import * as core from '../../core';

export const AdChangeStatus = {
  PendingApproval: 'pendingApproval',
  Approved: 'approved',
  Executing: 'executing',
  Verified: 'verified',
  Failed: 'failed',
  Rejected: 'rejected',
  RolledBack: 'rolledBack',
} as const;

export type AdChangeStatus = (typeof AdChangeStatus)[keyof typeof AdChangeStatus];

export const adChangeStatus = core.cast.identity<AdChangeStatus>();

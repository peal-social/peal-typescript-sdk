import * as core from '../../core';

export const ConnectSessionStatus = {
  Pending: 'pending',
  AwaitingSelection: 'awaiting_selection',
  Completed: 'completed',
  Failed: 'failed',
  Expired: 'expired',
} as const;

export type ConnectSessionStatus = (typeof ConnectSessionStatus)[keyof typeof ConnectSessionStatus];

export const connectSessionStatus = core.cast.identity<ConnectSessionStatus>();

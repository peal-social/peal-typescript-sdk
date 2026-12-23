import * as core from '../../core';

export const AdConnectSessionStatus = {
  Pending: 'pending',
} as const;

export type AdConnectSessionStatus =
  (typeof AdConnectSessionStatus)[keyof typeof AdConnectSessionStatus];

export const adConnectSessionStatus = core.cast.identity<AdConnectSessionStatus>();

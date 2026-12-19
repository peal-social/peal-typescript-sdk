import * as core from '../../core';

export const AdAccountStatus = {
  ConnectedReadOnly: 'connectedReadOnly',
  WritesApproved: 'writesApproved',
  Paused: 'paused',
  Disconnected: 'disconnected',
} as const;

export type AdAccountStatus = (typeof AdAccountStatus)[keyof typeof AdAccountStatus];

export const adAccountStatus = core.cast.identity<AdAccountStatus>();

import * as core from '../../core';

export const AdAccountSafetyStatus = {
  ConnectedReadOnly: 'connectedReadOnly',
  WritesApproved: 'writesApproved',
} as const;

export type AdAccountSafetyStatus =
  (typeof AdAccountSafetyStatus)[keyof typeof AdAccountSafetyStatus];

export const adAccountSafetyStatus = core.cast.identity<AdAccountSafetyStatus>();

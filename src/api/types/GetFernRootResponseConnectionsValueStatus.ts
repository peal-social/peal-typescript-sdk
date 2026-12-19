import * as core from '../../core';

export const GetFernRootResponseConnectionsValueStatus = {
  Active: 'active',
  ExpiringSoon: 'expiringSoon',
  NeedsReconnect: 'needsReconnect',
  Disconnected: 'disconnected',
} as const;

export type GetFernRootResponseConnectionsValueStatus =
  (typeof GetFernRootResponseConnectionsValueStatus)[keyof typeof GetFernRootResponseConnectionsValueStatus];

export const getFernRootResponseConnectionsValueStatus =
  core.cast.identity<GetFernRootResponseConnectionsValueStatus>();

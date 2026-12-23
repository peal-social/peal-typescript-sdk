import * as core from '../../../../core';

export const GetConnectionsResponseConnectionsValueStatus = {
  Active: 'active',
  ExpiringSoon: 'expiringSoon',
  NeedsReconnect: 'needsReconnect',
  Disconnected: 'disconnected',
} as const;

export type GetConnectionsResponseConnectionsValueStatus =
  (typeof GetConnectionsResponseConnectionsValueStatus)[keyof typeof GetConnectionsResponseConnectionsValueStatus];

export const getConnectionsResponseConnectionsValueStatus =
  core.cast.identity<GetConnectionsResponseConnectionsValueStatus>();

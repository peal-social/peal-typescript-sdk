import * as core from '../../../../core';

export const CreateConnectSessionRequestCredentialsMode = {
  ManagedOauth: 'managed_oauth',
  ByoCredentials: 'byo_credentials',
} as const;

export type CreateConnectSessionRequestCredentialsMode =
  (typeof CreateConnectSessionRequestCredentialsMode)[keyof typeof CreateConnectSessionRequestCredentialsMode];

export const createConnectSessionRequestCredentialsMode =
  core.cast.identity<CreateConnectSessionRequestCredentialsMode>();

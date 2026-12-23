import * as core from '../../core';

export const CredentialsMode = {
  ManagedOauth: 'managed_oauth',
  ByoCredentials: 'byo_credentials',
  AppPassword: 'app_password',
} as const;

export type CredentialsMode = (typeof CredentialsMode)[keyof typeof CredentialsMode];

export const credentialsMode = core.cast.identity<CredentialsMode>();

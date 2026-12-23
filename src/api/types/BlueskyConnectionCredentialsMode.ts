import * as core from '../../core';

export const BlueskyConnectionCredentialsMode = {
  AppPassword: 'app_password',
} as const;

export type BlueskyConnectionCredentialsMode =
  (typeof BlueskyConnectionCredentialsMode)[keyof typeof BlueskyConnectionCredentialsMode];

export const blueskyConnectionCredentialsMode =
  core.cast.identity<BlueskyConnectionCredentialsMode>();

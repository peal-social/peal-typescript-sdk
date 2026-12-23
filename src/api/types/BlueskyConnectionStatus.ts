import * as core from '../../core';

export const BlueskyConnectionStatus = {
  Active: 'active',
} as const;

export type BlueskyConnectionStatus =
  (typeof BlueskyConnectionStatus)[keyof typeof BlueskyConnectionStatus];

export const blueskyConnectionStatus = core.cast.identity<BlueskyConnectionStatus>();

import * as core from '../../core';

export const BlueskyConnectionPlatform = {
  Bluesky: 'bluesky',
} as const;

export type BlueskyConnectionPlatform =
  (typeof BlueskyConnectionPlatform)[keyof typeof BlueskyConnectionPlatform];

export const blueskyConnectionPlatform = core.cast.identity<BlueskyConnectionPlatform>();

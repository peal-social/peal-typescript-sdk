import * as core from '../../core';

export const SocialPlatform = {
  Linkedin: 'linkedin',
  X: 'x',
  Instagram: 'instagram',
  Facebook: 'facebook',
  Tiktok: 'tiktok',
  Youtube: 'youtube',
  Threads: 'threads',
  Bluesky: 'bluesky',
} as const;

export type SocialPlatform = (typeof SocialPlatform)[keyof typeof SocialPlatform];

export const socialPlatform = core.cast.identity<SocialPlatform>();

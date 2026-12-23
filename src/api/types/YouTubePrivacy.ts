import * as core from '../../core';

export const YouTubePrivacy = {
  Public: 'public',
  Unlisted: 'unlisted',
  Private: 'private',
} as const;

export type YouTubePrivacy = (typeof YouTubePrivacy)[keyof typeof YouTubePrivacy];

export const youTubePrivacy = core.cast.identity<YouTubePrivacy>();

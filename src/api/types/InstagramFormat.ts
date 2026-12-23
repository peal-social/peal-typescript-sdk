import * as core from '../../core';

export const InstagramFormat = {
  Feed: 'feed',
  Story: 'story',
} as const;

export type InstagramFormat = (typeof InstagramFormat)[keyof typeof InstagramFormat];

export const instagramFormat = core.cast.identity<InstagramFormat>();

import * as core from '../../core';

export const FacebookFormat = {
  Feed: 'feed',
  Story: 'story',
  Reel: 'reel',
} as const;

export type FacebookFormat = (typeof FacebookFormat)[keyof typeof FacebookFormat];

export const facebookFormat = core.cast.identity<FacebookFormat>();

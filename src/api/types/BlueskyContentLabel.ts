import * as core from '../../core';

export const BlueskyContentLabel = {
  Sexual: 'sexual',
  Nudity: 'nudity',
  Porn: 'porn',
  GraphicMedia: 'graphic-media',
} as const;

export type BlueskyContentLabel = (typeof BlueskyContentLabel)[keyof typeof BlueskyContentLabel];

export const blueskyContentLabel = core.cast.identity<BlueskyContentLabel>();

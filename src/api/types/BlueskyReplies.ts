import * as core from '../../core';

export const BlueskyReplies = {
  Everyone: 'everyone',
  Nobody: 'nobody',
  Limited: 'limited',
} as const;

export type BlueskyReplies = (typeof BlueskyReplies)[keyof typeof BlueskyReplies];

export const blueskyReplies = core.cast.identity<BlueskyReplies>();

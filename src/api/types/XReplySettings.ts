import * as core from '../../core';

export const XReplySettings = {
  Following: 'following',
  MentionedUsers: 'mentionedUsers',
  Subscribers: 'subscribers',
  Verified: 'verified',
} as const;

export type XReplySettings = (typeof XReplySettings)[keyof typeof XReplySettings];

export const xReplySettings = core.cast.identity<XReplySettings>();

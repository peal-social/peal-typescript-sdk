import * as core from '../../core';

export const ThreadsReplyControl = {
  Everyone: 'everyone',
  AccountsYouFollow: 'accounts_you_follow',
  MentionedOnly: 'mentioned_only',
  ParentPostAuthorOnly: 'parent_post_author_only',
  FollowersOnly: 'followers_only',
} as const;

export type ThreadsReplyControl = (typeof ThreadsReplyControl)[keyof typeof ThreadsReplyControl];

export const threadsReplyControl = core.cast.identity<ThreadsReplyControl>();

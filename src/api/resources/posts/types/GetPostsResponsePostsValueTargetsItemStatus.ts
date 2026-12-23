import * as core from '../../../../core';

export const GetPostsResponsePostsValueTargetsItemStatus = {
  Pending: 'pending',
  Published: 'published',
  Failed: 'failed',
  Unconfirmed: 'unconfirmed',
  Cancelled: 'cancelled',
} as const;

export type GetPostsResponsePostsValueTargetsItemStatus =
  (typeof GetPostsResponsePostsValueTargetsItemStatus)[keyof typeof GetPostsResponsePostsValueTargetsItemStatus];

export const getPostsResponsePostsValueTargetsItemStatus =
  core.cast.identity<GetPostsResponsePostsValueTargetsItemStatus>();

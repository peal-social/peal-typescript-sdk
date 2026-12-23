import * as core from '../../../../core';

export const GetPostsResponsePostsValueStatus = {
  Draft: 'draft',
  InReview: 'inReview',
  Approved: 'approved',
  Scheduled: 'scheduled',
  Publishing: 'publishing',
  Published: 'published',
  PartialFailure: 'partialFailure',
  Failed: 'failed',
  Unconfirmed: 'unconfirmed',
  Cancelled: 'cancelled',
} as const;

export type GetPostsResponsePostsValueStatus =
  (typeof GetPostsResponsePostsValueStatus)[keyof typeof GetPostsResponsePostsValueStatus];

export const getPostsResponsePostsValueStatus =
  core.cast.identity<GetPostsResponsePostsValueStatus>();

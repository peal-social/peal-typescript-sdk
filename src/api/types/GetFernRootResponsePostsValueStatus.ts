import * as core from '../../core';

export const GetFernRootResponsePostsValueStatus = {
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

export type GetFernRootResponsePostsValueStatus =
  (typeof GetFernRootResponsePostsValueStatus)[keyof typeof GetFernRootResponsePostsValueStatus];

export const getFernRootResponsePostsValueStatus =
  core.cast.identity<GetFernRootResponsePostsValueStatus>();

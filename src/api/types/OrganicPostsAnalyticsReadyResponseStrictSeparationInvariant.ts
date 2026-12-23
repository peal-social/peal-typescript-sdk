import * as core from '../../core';

export const OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant = {
  OrganicAndPaidNeverBlended: 'organic_and_paid_never_blended',
} as const;

export type OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant =
  (typeof OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant)[keyof typeof OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant];

export const organicPostsAnalyticsReadyResponseStrictSeparationInvariant =
  core.cast.identity<OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant>();

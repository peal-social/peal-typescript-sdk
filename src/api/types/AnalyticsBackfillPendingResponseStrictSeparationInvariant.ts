import * as core from '../../core';

export const AnalyticsBackfillPendingResponseStrictSeparationInvariant = {
  OrganicAndPaidNeverBlended: 'organic_and_paid_never_blended',
} as const;

export type AnalyticsBackfillPendingResponseStrictSeparationInvariant =
  (typeof AnalyticsBackfillPendingResponseStrictSeparationInvariant)[keyof typeof AnalyticsBackfillPendingResponseStrictSeparationInvariant];

export const analyticsBackfillPendingResponseStrictSeparationInvariant =
  core.cast.identity<AnalyticsBackfillPendingResponseStrictSeparationInvariant>();

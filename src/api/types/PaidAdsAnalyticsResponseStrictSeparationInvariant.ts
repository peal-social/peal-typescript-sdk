import * as core from '../../core';

export const PaidAdsAnalyticsResponseStrictSeparationInvariant = {
  OrganicAndPaidNeverBlended: 'organic_and_paid_never_blended',
} as const;

export type PaidAdsAnalyticsResponseStrictSeparationInvariant =
  (typeof PaidAdsAnalyticsResponseStrictSeparationInvariant)[keyof typeof PaidAdsAnalyticsResponseStrictSeparationInvariant];

export const paidAdsAnalyticsResponseStrictSeparationInvariant =
  core.cast.identity<PaidAdsAnalyticsResponseStrictSeparationInvariant>();

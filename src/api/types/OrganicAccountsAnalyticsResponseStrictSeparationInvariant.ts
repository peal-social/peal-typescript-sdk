import * as core from '../../core';

export const OrganicAccountsAnalyticsResponseStrictSeparationInvariant = {
  OrganicAndPaidNeverBlended: 'organic_and_paid_never_blended',
} as const;

export type OrganicAccountsAnalyticsResponseStrictSeparationInvariant =
  (typeof OrganicAccountsAnalyticsResponseStrictSeparationInvariant)[keyof typeof OrganicAccountsAnalyticsResponseStrictSeparationInvariant];

export const organicAccountsAnalyticsResponseStrictSeparationInvariant =
  core.cast.identity<OrganicAccountsAnalyticsResponseStrictSeparationInvariant>();

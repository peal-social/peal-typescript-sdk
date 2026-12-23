import * as core from '../../core';

export const AnalyticsDeltaPageStrictSeparationInvariant = {
  OrganicAndPaidNeverBlended: 'organic_and_paid_never_blended',
} as const;

export type AnalyticsDeltaPageStrictSeparationInvariant =
  (typeof AnalyticsDeltaPageStrictSeparationInvariant)[keyof typeof AnalyticsDeltaPageStrictSeparationInvariant];

export const analyticsDeltaPageStrictSeparationInvariant =
  core.cast.identity<AnalyticsDeltaPageStrictSeparationInvariant>();

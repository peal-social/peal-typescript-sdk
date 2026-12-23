import * as core from '../../core';

export const PaidAdDailyMetricScope = {
  Paid: 'paid',
} as const;

export type PaidAdDailyMetricScope =
  (typeof PaidAdDailyMetricScope)[keyof typeof PaidAdDailyMetricScope];

export const paidAdDailyMetricScope = core.cast.identity<PaidAdDailyMetricScope>();

import * as core from '../../core';

export const AdPerformanceRowCurrency = {
  Usd: 'USD',
} as const;

export type AdPerformanceRowCurrency =
  (typeof AdPerformanceRowCurrency)[keyof typeof AdPerformanceRowCurrency];

export const adPerformanceRowCurrency = core.cast.identity<AdPerformanceRowCurrency>();

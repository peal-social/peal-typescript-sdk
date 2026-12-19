import * as core from '../../core';

export const AdSpendCeilingCurrency = {
  Usd: 'USD',
} as const;

export type AdSpendCeilingCurrency =
  (typeof AdSpendCeilingCurrency)[keyof typeof AdSpendCeilingCurrency];

export const adSpendCeilingCurrency = core.cast.identity<AdSpendCeilingCurrency>();

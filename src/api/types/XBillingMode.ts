import * as core from '../../core';

export const XBillingMode = {
  IncludedAllowance: 'includedAllowance',
  AtCostCapped: 'atCostCapped',
  ByoApp: 'byoApp',
} as const;

export type XBillingMode = (typeof XBillingMode)[keyof typeof XBillingMode];

export const xBillingMode = core.cast.identity<XBillingMode>();

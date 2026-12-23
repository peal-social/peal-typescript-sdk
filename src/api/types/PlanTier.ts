import * as core from '../../core';

export const PlanTier = {
  Free: 'free',
  Pro: 'pro',
  Agency: 'agency',
  Scale: 'scale',
  SelfHosted: 'selfHosted',
} as const;

export type PlanTier = (typeof PlanTier)[keyof typeof PlanTier];

export const planTier = core.cast.identity<PlanTier>();

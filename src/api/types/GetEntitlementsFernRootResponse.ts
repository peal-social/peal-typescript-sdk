import * as core from '../../core';
import { PlanTier, planTier } from './PlanTier';
import { XBillingMode, xBillingMode } from './XBillingMode';

export interface GetEntitlementsFernRootResponse {
  billingEnabled: boolean;
  byoXAppConfigured?: boolean;
  cancelAtPeriodEnd: boolean;
  closed: boolean;
  hasPaymentMethod: boolean;
  /** Peal billing tier: free, pro ($29), agency ($49), scale ($99), or selfHosted ($0). */
  tier: PlanTier;
  /** How a workspace handles X API publishing costs beyond its included monthly standard-post allowance. */
  xBillingMode: XBillingMode;
  xMonthSpendCents: number;
  xMonthlyCapCents: number;
  xStandardPostsUsed: number;
}

/**
 * Cast schema for the GetEntitlementsFernRootResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getEntitlementsFernRootResponse =
  core.cast.identity<GetEntitlementsFernRootResponse>();

/**
 * Cast schema for mapping API responses to the GetEntitlementsFernRootResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getEntitlementsFernRootResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'billingEnabled',
      'byoXAppConfigured',
      'cancelAtPeriodEnd',
      'closed',
      'hasPaymentMethod',
      'tier',
      'xBillingMode',
      'xMonthSpendCents',
      'xMonthlyCapCents',
      'xStandardPostsUsed',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      billingEnabled: raw['billingEnabled'],
      byoXAppConfigured: raw['byoXAppConfigured'],
      cancelAtPeriodEnd: raw['cancelAtPeriodEnd'],
      closed: raw['closed'],
      hasPaymentMethod: raw['hasPaymentMethod'],
      tier: raw['tier'],
      xBillingMode: raw['xBillingMode'],
      xMonthSpendCents: raw['xMonthSpendCents'],
      xMonthlyCapCents: raw['xMonthlyCapCents'],
      xStandardPostsUsed: raw['xStandardPostsUsed'],
    };
  },
  [
    'billingEnabled',
    'cancelAtPeriodEnd',
    'closed',
    'hasPaymentMethod',
    'tier',
    'xBillingMode',
    'xMonthSpendCents',
    'xMonthlyCapCents',
    'xStandardPostsUsed',
  ],
);

/**
 * Cast schema for mapping the GetEntitlementsFernRootResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getEntitlementsFernRootResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      billingEnabled: raw['billingEnabled'],
      byoXAppConfigured: raw['byoXAppConfigured'],
      cancelAtPeriodEnd: raw['cancelAtPeriodEnd'],
      closed: raw['closed'],
      hasPaymentMethod: raw['hasPaymentMethod'],
      tier: raw['tier'],
      xBillingMode: raw['xBillingMode'],
      xMonthSpendCents: raw['xMonthSpendCents'],
      xMonthlyCapCents: raw['xMonthlyCapCents'],
      xStandardPostsUsed: raw['xStandardPostsUsed'],
    };
  },
  [
    'billingEnabled',
    'cancelAtPeriodEnd',
    'closed',
    'hasPaymentMethod',
    'tier',
    'xBillingMode',
    'xMonthSpendCents',
    'xMonthlyCapCents',
    'xStandardPostsUsed',
  ],
);

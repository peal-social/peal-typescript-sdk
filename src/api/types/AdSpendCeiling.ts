import * as core from '../../core';
import { Iso4217Currency } from './Iso4217Currency';

/**
 * Owner-set hard daily and monthly spend caps and delta guardrails on an ad account.
 */
export interface AdSpendCeiling {
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency: Iso4217Currency;
  dailyBudgetCapCents: number;
  learningPhaseWarnDeltaPct?: number;
  max24hBudgetDeltaPct?: number;
  maxCampaignsCreatedPer24h?: number;
  monthlySpendCeilingCents: number;
}

/**
 * Cast schema for the AdSpendCeiling model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const adSpendCeiling = core.cast.identity<AdSpendCeiling>();

/**
 * Cast schema for mapping API responses to the AdSpendCeiling application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const adSpendCeilingResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'currency',
      'dailyBudgetCapCents',
      'learningPhaseWarnDeltaPct',
      'max24hBudgetDeltaPct',
      'maxCampaignsCreatedPer24h',
      'monthlySpendCeilingCents',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      currency: raw['currency'],
      dailyBudgetCapCents: raw['dailyBudgetCapCents'],
      learningPhaseWarnDeltaPct: raw['learningPhaseWarnDeltaPct'],
      max24hBudgetDeltaPct: raw['max24hBudgetDeltaPct'],
      maxCampaignsCreatedPer24h: raw['maxCampaignsCreatedPer24h'],
      monthlySpendCeilingCents: raw['monthlySpendCeilingCents'],
    };
  },
  ['currency', 'dailyBudgetCapCents', 'monthlySpendCeilingCents'],
);

/**
 * Cast schema for mapping the AdSpendCeiling application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const adSpendCeilingRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      currency: raw['currency'],
      dailyBudgetCapCents: raw['dailyBudgetCapCents'],
      learningPhaseWarnDeltaPct: raw['learningPhaseWarnDeltaPct'],
      max24hBudgetDeltaPct: raw['max24hBudgetDeltaPct'],
      maxCampaignsCreatedPer24h: raw['maxCampaignsCreatedPer24h'],
      monthlySpendCeilingCents: raw['monthlySpendCeilingCents'],
    };
  },
  ['currency', 'dailyBudgetCapCents', 'monthlySpendCeilingCents'],
);

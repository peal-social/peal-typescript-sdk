import * as core from '../../core';
import { AdAccountSafetyStatus, adAccountSafetyStatus } from './AdAccountSafetyStatus';
import { Iso4217Currency } from './Iso4217Currency';

/**
 * Active spend ceilings and write-approval status for a connected ad account.
 */
export interface AdAccountSafety {
  adAccountId: string;
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency: Iso4217Currency;
  dailyBudgetCapMinorUnits: number;
  enableWrites: boolean;
  learningPhaseWarnDeltaPct: number;
  max24hBudgetDeltaPct: number;
  maxCampaignsCreatedPer24h: number;
  monthlySpendCeilingMinorUnits: number;
  status: AdAccountSafetyStatus;
}

export namespace AdAccountSafety {
  export type Status = AdAccountSafetyStatus;
  export const Status = AdAccountSafetyStatus;
}

/**
 * Cast schema for the AdAccountSafety model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const adAccountSafety = core.cast.identity<AdAccountSafety>();

/**
 * Cast schema for mapping API responses to the AdAccountSafety application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const adAccountSafetyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'currency',
      'dailyBudgetCapMinorUnits',
      'enableWrites',
      'learningPhaseWarnDeltaPct',
      'max24hBudgetDeltaPct',
      'maxCampaignsCreatedPer24h',
      'monthlySpendCeilingMinorUnits',
      'status',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      adAccountId: raw['adAccountId'],
      currency: raw['currency'],
      dailyBudgetCapMinorUnits: raw['dailyBudgetCapMinorUnits'],
      enableWrites: raw['enableWrites'],
      learningPhaseWarnDeltaPct: raw['learningPhaseWarnDeltaPct'],
      max24hBudgetDeltaPct: raw['max24hBudgetDeltaPct'],
      maxCampaignsCreatedPer24h: raw['maxCampaignsCreatedPer24h'],
      monthlySpendCeilingMinorUnits: raw['monthlySpendCeilingMinorUnits'],
      status: raw['status'],
    };
  },
  [
    'adAccountId',
    'currency',
    'dailyBudgetCapMinorUnits',
    'enableWrites',
    'learningPhaseWarnDeltaPct',
    'max24hBudgetDeltaPct',
    'maxCampaignsCreatedPer24h',
    'monthlySpendCeilingMinorUnits',
    'status',
  ],
);

/**
 * Cast schema for mapping the AdAccountSafety application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const adAccountSafetyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      currency: raw['currency'],
      dailyBudgetCapMinorUnits: raw['dailyBudgetCapMinorUnits'],
      enableWrites: raw['enableWrites'],
      learningPhaseWarnDeltaPct: raw['learningPhaseWarnDeltaPct'],
      max24hBudgetDeltaPct: raw['max24hBudgetDeltaPct'],
      maxCampaignsCreatedPer24h: raw['maxCampaignsCreatedPer24h'],
      monthlySpendCeilingMinorUnits: raw['monthlySpendCeilingMinorUnits'],
      status: raw['status'],
    };
  },
  [
    'adAccountId',
    'currency',
    'dailyBudgetCapMinorUnits',
    'enableWrites',
    'learningPhaseWarnDeltaPct',
    'max24hBudgetDeltaPct',
    'maxCampaignsCreatedPer24h',
    'monthlySpendCeilingMinorUnits',
    'status',
  ],
);

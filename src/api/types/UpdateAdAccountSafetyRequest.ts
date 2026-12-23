import * as core from '../../core';
import { Iso4217Currency } from './Iso4217Currency';

/**
 * Human-owner safety ceiling configuration for a connected ad account in its native ISO-4217 currency.
 */
export interface UpdateAdAccountSafetyRequest {
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency: Iso4217Currency;
  dailyBudgetCapMinorUnits: number;
  enableWrites: boolean;
  learningPhaseWarnDeltaPct?: number;
  max24hBudgetDeltaPct?: number;
  maxCampaignsCreatedPer24h?: number;
  monthlySpendCeilingMinorUnits: number;
}

/**
 * Cast schema for the UpdateAdAccountSafetyRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const updateAdAccountSafetyRequest = core.cast.identity<UpdateAdAccountSafetyRequest>();

/**
 * Cast schema for mapping API responses to the UpdateAdAccountSafetyRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const updateAdAccountSafetyRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'currency',
      'dailyBudgetCapMinorUnits',
      'enableWrites',
      'learningPhaseWarnDeltaPct',
      'max24hBudgetDeltaPct',
      'maxCampaignsCreatedPer24h',
      'monthlySpendCeilingMinorUnits',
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
      dailyBudgetCapMinorUnits: raw['dailyBudgetCapMinorUnits'],
      enableWrites: raw['enableWrites'],
      learningPhaseWarnDeltaPct: raw['learningPhaseWarnDeltaPct'],
      max24hBudgetDeltaPct: raw['max24hBudgetDeltaPct'],
      maxCampaignsCreatedPer24h: raw['maxCampaignsCreatedPer24h'],
      monthlySpendCeilingMinorUnits: raw['monthlySpendCeilingMinorUnits'],
    };
  },
  ['currency', 'dailyBudgetCapMinorUnits', 'enableWrites', 'monthlySpendCeilingMinorUnits'],
);

/**
 * Cast schema for mapping the UpdateAdAccountSafetyRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const updateAdAccountSafetyRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      currency: raw['currency'],
      dailyBudgetCapMinorUnits: raw['dailyBudgetCapMinorUnits'],
      enableWrites: raw['enableWrites'],
      learningPhaseWarnDeltaPct: raw['learningPhaseWarnDeltaPct'],
      max24hBudgetDeltaPct: raw['max24hBudgetDeltaPct'],
      maxCampaignsCreatedPer24h: raw['maxCampaignsCreatedPer24h'],
      monthlySpendCeilingMinorUnits: raw['monthlySpendCeilingMinorUnits'],
    };
  },
  ['currency', 'dailyBudgetCapMinorUnits', 'enableWrites', 'monthlySpendCeilingMinorUnits'],
);

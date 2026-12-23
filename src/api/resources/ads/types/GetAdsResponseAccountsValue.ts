import * as core from '../../../../core';
import {
  AdSpendCeiling,
  adSpendCeiling,
  adSpendCeilingRequest,
  adSpendCeilingResponse,
} from '../../../types/AdSpendCeiling';
import { AdNetwork, adNetwork } from '../../../types/AdNetwork';
import { AdAccountStatus, adAccountStatus } from '../../../types/AdAccountStatus';
import { Iso4217Currency } from '../../../types/Iso4217Currency';

export interface GetAdsResponseAccountsValue {
  /** Owner-set hard daily and monthly spend caps and delta guardrails on an ad account. */
  ceiling: AdSpendCeiling;
  committedDailyBudgetCents?: number;
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency?: Iso4217Currency;
  currentMonthSpendCents: number;
  displayName: string;
  /** The ad network. */
  network: AdNetwork;
  /** Operational and write-approval state of a connected ad account. */
  status: AdAccountStatus;
}

/**
 * Cast schema for the GetAdsResponseAccountsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getAdsResponseAccountsValue = core.cast.identity<GetAdsResponseAccountsValue>();

/**
 * Cast schema for mapping API responses to the GetAdsResponseAccountsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getAdsResponseAccountsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'ceiling',
      'committedDailyBudgetCents',
      'currency',
      'currentMonthSpendCents',
      'displayName',
      'network',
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
      ceiling:
        raw['ceiling'] == null ? raw['ceiling'] : adSpendCeilingResponse.parse(raw['ceiling']),
      committedDailyBudgetCents: raw['committedDailyBudgetCents'],
      currency: raw['currency'],
      currentMonthSpendCents: raw['currentMonthSpendCents'],
      displayName: raw['displayName'],
      network: raw['network'],
      status: raw['status'],
    };
  },
  ['ceiling', 'currentMonthSpendCents', 'displayName', 'network', 'status'],
);

/**
 * Cast schema for mapping the GetAdsResponseAccountsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getAdsResponseAccountsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      ceiling:
        raw['ceiling'] == null ? raw['ceiling'] : adSpendCeilingRequest.parse(raw['ceiling']),
      committedDailyBudgetCents: raw['committedDailyBudgetCents'],
      currency: raw['currency'],
      currentMonthSpendCents: raw['currentMonthSpendCents'],
      displayName: raw['displayName'],
      network: raw['network'],
      status: raw['status'],
    };
  },
  ['ceiling', 'currentMonthSpendCents', 'displayName', 'network', 'status'],
);

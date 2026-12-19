import * as core from '../../core';
import {
  AdSpendCeiling,
  adSpendCeiling,
  adSpendCeilingRequest,
  adSpendCeilingResponse,
} from './AdSpendCeiling';
import { AdNetwork, adNetwork } from './AdNetwork';
import { AdAccountStatus, adAccountStatus } from './AdAccountStatus';

export interface GetFernRootResponseAccountsValue {
  /** Owner-set hard daily and monthly USD spend caps on an ad account. */
  ceiling: AdSpendCeiling;
  committedDailyBudgetCents?: number;
  currentMonthSpendCents: number;
  displayName: string;
  /** Supported paid advertising networks in Peal V2. */
  network: AdNetwork;
  /** Operational and write-approval state of a connected ad account. */
  status: AdAccountStatus;
}

/**
 * Cast schema for the GetFernRootResponseAccountsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponseAccountsValue =
  core.cast.identity<GetFernRootResponseAccountsValue>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponseAccountsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponseAccountsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'ceiling',
      'committedDailyBudgetCents',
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
      currentMonthSpendCents: raw['currentMonthSpendCents'],
      displayName: raw['displayName'],
      network: raw['network'],
      status: raw['status'],
    };
  },
  ['ceiling', 'currentMonthSpendCents', 'displayName', 'network', 'status'],
);

/**
 * Cast schema for mapping the GetFernRootResponseAccountsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponseAccountsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      ceiling:
        raw['ceiling'] == null ? raw['ceiling'] : adSpendCeilingRequest.parse(raw['ceiling']),
      committedDailyBudgetCents: raw['committedDailyBudgetCents'],
      currentMonthSpendCents: raw['currentMonthSpendCents'],
      displayName: raw['displayName'],
      network: raw['network'],
      status: raw['status'],
    };
  },
  ['ceiling', 'currentMonthSpendCents', 'displayName', 'network', 'status'],
);

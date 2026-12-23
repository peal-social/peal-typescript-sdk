import * as core from '../../core';
import { AttributionWindow, attributionWindow } from './AttributionWindow';
import { AdNetwork, adNetwork } from './AdNetwork';
import { PaidAdDailyMetricScope, paidAdDailyMetricScope } from './PaidAdDailyMetricScope';
import { Iso4217Currency } from './Iso4217Currency';

/**
 * Strictly paid ad daily metric row with explicit attribution window, ISO-4217 currency minor units, and optional organic post correlation.
 */
export interface PaidAdDailyMetric {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  adAccountId: string;
  adId: string | null;
  adSetId: string | null;
  /** Explicit paid-ads attribution window attached to every synced performance row so paid and organic metrics are never conflated (`28d_click` retained for persisted decode compatibility). */
  attributionWindow: AttributionWindow;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  campaignId: string;
  clicks: number;
  conversionAction: string;
  conversionValueMinorUnits: number | null;
  conversions: number;
  cpcMinorUnits: number | null;
  cpmMinorUnits: number | null;
  ctr: number | null;
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency: Iso4217Currency;
  day: string;
  deltaSeq?: number;
  impressions: number;
  isFinalized: boolean;
  linkedPostId: string | null;
  nativeBoostPostRef: string | null;
  /** The ad network. */
  network: AdNetwork;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  organizationId: string;
  profileId: string | null;
  reach: number | null;
  roas: number | null;
  scope: PaidAdDailyMetricScope;
  spendMinorUnits: number;
  syncedAt: string;
}

export namespace PaidAdDailyMetric {
  export type Scope = PaidAdDailyMetricScope;
  export const Scope = PaidAdDailyMetricScope;
}

/**
 * Cast schema for the PaidAdDailyMetric model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const paidAdDailyMetric = core.cast.identity<PaidAdDailyMetric>();

/**
 * Cast schema for mapping API responses to the PaidAdDailyMetric application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const paidAdDailyMetricResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'adId',
      'adSetId',
      'attributionWindow',
      'campaignId',
      'clicks',
      'conversionAction',
      'conversionValueMinorUnits',
      'conversions',
      'cpcMinorUnits',
      'cpmMinorUnits',
      'ctr',
      'currency',
      'day',
      'deltaSeq',
      'impressions',
      'isFinalized',
      'linkedPostId',
      'nativeBoostPostRef',
      'network',
      'organizationId',
      'profileId',
      'reach',
      'roas',
      'scope',
      'spendMinorUnits',
      'syncedAt',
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
      adId: raw['adId'],
      adSetId: raw['adSetId'],
      attributionWindow: raw['attributionWindow'],
      campaignId: raw['campaignId'],
      clicks: raw['clicks'],
      conversionAction: raw['conversionAction'],
      conversionValueMinorUnits: raw['conversionValueMinorUnits'],
      conversions: raw['conversions'],
      cpcMinorUnits: raw['cpcMinorUnits'],
      cpmMinorUnits: raw['cpmMinorUnits'],
      ctr: raw['ctr'],
      currency: raw['currency'],
      day: raw['day'],
      deltaSeq: raw['deltaSeq'],
      impressions: raw['impressions'],
      isFinalized: raw['isFinalized'],
      linkedPostId: raw['linkedPostId'],
      nativeBoostPostRef: raw['nativeBoostPostRef'],
      network: raw['network'],
      organizationId: raw['organizationId'],
      profileId: raw['profileId'],
      reach: raw['reach'],
      roas: raw['roas'],
      scope: raw['scope'],
      spendMinorUnits: raw['spendMinorUnits'],
      syncedAt: raw['syncedAt'],
    };
  },
  [
    'adAccountId',
    'adId',
    'adSetId',
    'attributionWindow',
    'campaignId',
    'clicks',
    'conversionAction',
    'conversionValueMinorUnits',
    'conversions',
    'cpcMinorUnits',
    'cpmMinorUnits',
    'ctr',
    'currency',
    'day',
    'impressions',
    'isFinalized',
    'linkedPostId',
    'nativeBoostPostRef',
    'network',
    'organizationId',
    'profileId',
    'reach',
    'roas',
    'scope',
    'spendMinorUnits',
    'syncedAt',
  ],
);

/**
 * Cast schema for mapping the PaidAdDailyMetric application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const paidAdDailyMetricRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      adId: raw['adId'],
      adSetId: raw['adSetId'],
      attributionWindow: raw['attributionWindow'],
      campaignId: raw['campaignId'],
      clicks: raw['clicks'],
      conversionAction: raw['conversionAction'],
      conversionValueMinorUnits: raw['conversionValueMinorUnits'],
      conversions: raw['conversions'],
      cpcMinorUnits: raw['cpcMinorUnits'],
      cpmMinorUnits: raw['cpmMinorUnits'],
      ctr: raw['ctr'],
      currency: raw['currency'],
      day: raw['day'],
      deltaSeq: raw['deltaSeq'],
      impressions: raw['impressions'],
      isFinalized: raw['isFinalized'],
      linkedPostId: raw['linkedPostId'],
      nativeBoostPostRef: raw['nativeBoostPostRef'],
      network: raw['network'],
      organizationId: raw['organizationId'],
      profileId: raw['profileId'],
      reach: raw['reach'],
      roas: raw['roas'],
      scope: raw['scope'],
      spendMinorUnits: raw['spendMinorUnits'],
      syncedAt: raw['syncedAt'],
    };
  },
  [
    'adAccountId',
    'adId',
    'adSetId',
    'attributionWindow',
    'campaignId',
    'clicks',
    'conversionAction',
    'conversionValueMinorUnits',
    'conversions',
    'cpcMinorUnits',
    'cpmMinorUnits',
    'ctr',
    'currency',
    'day',
    'impressions',
    'isFinalized',
    'linkedPostId',
    'nativeBoostPostRef',
    'network',
    'organizationId',
    'profileId',
    'reach',
    'roas',
    'scope',
    'spendMinorUnits',
    'syncedAt',
  ],
);

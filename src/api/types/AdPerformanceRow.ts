import * as core from '../../core';
import { AttributionWindow, attributionWindow } from './AttributionWindow';
import { AdNetwork, adNetwork } from './AdNetwork';
import { Iso4217Currency } from './Iso4217Currency';

/**
 * Synced paid ad campaign metrics with explicit attribution window and conversion action metadata.
 */
export interface AdPerformanceRow {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  adAccountId: string;
  /** Explicit paid-ads attribution window attached to every synced performance row so paid and organic metrics are never conflated (`28d_click` retained for persisted decode compatibility). */
  attributionWindow: AttributionWindow;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  campaignId: string;
  clicks: number;
  conversionAction: string;
  conversions: number;
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency: Iso4217Currency;
  impressions: number;
  linkedPostId: string | null;
  /** The ad network. */
  network: AdNetwork;
  spendCents: number;
}

/**
 * Cast schema for the AdPerformanceRow model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const adPerformanceRow = core.cast.identity<AdPerformanceRow>();

/**
 * Cast schema for mapping API responses to the AdPerformanceRow application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const adPerformanceRowResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'attributionWindow',
      'campaignId',
      'clicks',
      'conversionAction',
      'conversions',
      'currency',
      'impressions',
      'linkedPostId',
      'network',
      'spendCents',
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
      attributionWindow: raw['attributionWindow'],
      campaignId: raw['campaignId'],
      clicks: raw['clicks'],
      conversionAction: raw['conversionAction'],
      conversions: raw['conversions'],
      currency: raw['currency'],
      impressions: raw['impressions'],
      linkedPostId: raw['linkedPostId'],
      network: raw['network'],
      spendCents: raw['spendCents'],
    };
  },
  [
    'adAccountId',
    'attributionWindow',
    'campaignId',
    'clicks',
    'conversionAction',
    'conversions',
    'currency',
    'impressions',
    'linkedPostId',
    'network',
    'spendCents',
  ],
);

/**
 * Cast schema for mapping the AdPerformanceRow application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const adPerformanceRowRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      attributionWindow: raw['attributionWindow'],
      campaignId: raw['campaignId'],
      clicks: raw['clicks'],
      conversionAction: raw['conversionAction'],
      conversions: raw['conversions'],
      currency: raw['currency'],
      impressions: raw['impressions'],
      linkedPostId: raw['linkedPostId'],
      network: raw['network'],
      spendCents: raw['spendCents'],
    };
  },
  [
    'adAccountId',
    'attributionWindow',
    'campaignId',
    'clicks',
    'conversionAction',
    'conversions',
    'currency',
    'impressions',
    'linkedPostId',
    'network',
    'spendCents',
  ],
);

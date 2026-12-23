import * as core from '../../core';
import {
  OrganicAccountMetricSnapshot,
  organicAccountMetricSnapshot,
  organicAccountMetricSnapshotRequest,
  organicAccountMetricSnapshotResponse,
} from './OrganicAccountMetricSnapshot';
import {
  OrganicPostMetricSnapshot,
  organicPostMetricSnapshot,
  organicPostMetricSnapshotRequest,
  organicPostMetricSnapshotResponse,
} from './OrganicPostMetricSnapshot';
import {
  PaidAdDailyMetric,
  paidAdDailyMetric,
  paidAdDailyMetricRequest,
  paidAdDailyMetricResponse,
} from './PaidAdDailyMetric';
import {
  AnalyticsDeltaPageStrictSeparationInvariant,
  analyticsDeltaPageStrictSeparationInvariant,
} from './AnalyticsDeltaPageStrictSeparationInvariant';

/**
 * Cursor-based incremental analytics delta page strictly separating organic snapshots and paid ad metrics.
 */
export interface AnalyticsDeltaPage {
  cursor: string;
  hasMore: boolean;
  nextCursor: string;
  organicAccounts: OrganicAccountMetricSnapshot[];
  organicPosts: OrganicPostMetricSnapshot[];
  paidAds: PaidAdDailyMetric[];
  paidAdsIncluded: boolean;
  strictSeparationInvariant: AnalyticsDeltaPageStrictSeparationInvariant;
}

export namespace AnalyticsDeltaPage {
  export type StrictSeparationInvariant = AnalyticsDeltaPageStrictSeparationInvariant;
  export const StrictSeparationInvariant = AnalyticsDeltaPageStrictSeparationInvariant;
}

/**
 * Cast schema for the AnalyticsDeltaPage model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const analyticsDeltaPage = core.cast.identity<AnalyticsDeltaPage>();

/**
 * Cast schema for mapping API responses to the AnalyticsDeltaPage application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const analyticsDeltaPageResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'cursor',
      'hasMore',
      'nextCursor',
      'organicAccounts',
      'organicPosts',
      'paidAds',
      'paidAdsIncluded',
      'strictSeparationInvariant',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      cursor: raw['cursor'],
      hasMore: raw['hasMore'],
      nextCursor: raw['nextCursor'],
      organicAccounts: Array.isArray(raw['organicAccounts'])
        ? (raw['organicAccounts'] as any[]).map((v: any) =>
            v == null ? v : organicAccountMetricSnapshotResponse.parse(v),
          )
        : (raw['organicAccounts'] as any),
      organicPosts: Array.isArray(raw['organicPosts'])
        ? (raw['organicPosts'] as any[]).map((v: any) =>
            v == null ? v : organicPostMetricSnapshotResponse.parse(v),
          )
        : (raw['organicPosts'] as any),
      paidAds: Array.isArray(raw['paidAds'])
        ? (raw['paidAds'] as any[]).map((v: any) =>
            v == null ? v : paidAdDailyMetricResponse.parse(v),
          )
        : (raw['paidAds'] as any),
      paidAdsIncluded: raw['paidAdsIncluded'],
      strictSeparationInvariant: raw['strictSeparationInvariant'],
    };
  },
  [
    'cursor',
    'hasMore',
    'nextCursor',
    'organicAccounts',
    'organicPosts',
    'paidAds',
    'paidAdsIncluded',
    'strictSeparationInvariant',
  ],
);

/**
 * Cast schema for mapping the AnalyticsDeltaPage application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const analyticsDeltaPageRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      cursor: raw['cursor'],
      hasMore: raw['hasMore'],
      nextCursor: raw['nextCursor'],
      organicAccounts: Array.isArray(raw['organicAccounts'])
        ? (raw['organicAccounts'] as any[]).map((v: any) =>
            v == null ? v : organicAccountMetricSnapshotRequest.parse(v),
          )
        : (raw['organicAccounts'] as any),
      organicPosts: Array.isArray(raw['organicPosts'])
        ? (raw['organicPosts'] as any[]).map((v: any) =>
            v == null ? v : organicPostMetricSnapshotRequest.parse(v),
          )
        : (raw['organicPosts'] as any),
      paidAds: Array.isArray(raw['paidAds'])
        ? (raw['paidAds'] as any[]).map((v: any) =>
            v == null ? v : paidAdDailyMetricRequest.parse(v),
          )
        : (raw['paidAds'] as any),
      paidAdsIncluded: raw['paidAdsIncluded'],
      strictSeparationInvariant: raw['strictSeparationInvariant'],
    };
  },
  [
    'cursor',
    'hasMore',
    'nextCursor',
    'organicAccounts',
    'organicPosts',
    'paidAds',
    'paidAdsIncluded',
    'strictSeparationInvariant',
  ],
);

import * as core from '../../core';
import {
  PaidAdDailyMetric,
  paidAdDailyMetric,
  paidAdDailyMetricRequest,
  paidAdDailyMetricResponse,
} from './PaidAdDailyMetric';
import {
  PaginationMeta,
  paginationMeta,
  paginationMetaRequest,
  paginationMetaResponse,
} from './PaginationMeta';
import {
  PaidAdsAnalyticsResponseStrictSeparationInvariant,
  paidAdsAnalyticsResponseStrictSeparationInvariant,
} from './PaidAdsAnalyticsResponseStrictSeparationInvariant';

/**
 * Strictly paid ad campaign/adset/ad daily metrics (requires `ads:read` scope).
 */
export interface PaidAdsAnalyticsResponse {
  data: PaidAdDailyMetric[];
  /** Opaque keyset pagination cursor metadata. */
  pagination: PaginationMeta;
  strictSeparationInvariant: PaidAdsAnalyticsResponseStrictSeparationInvariant;
}

export namespace PaidAdsAnalyticsResponse {
  export type StrictSeparationInvariant = PaidAdsAnalyticsResponseStrictSeparationInvariant;
  export const StrictSeparationInvariant = PaidAdsAnalyticsResponseStrictSeparationInvariant;
}

/**
 * Cast schema for the PaidAdsAnalyticsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const paidAdsAnalyticsResponse = core.cast.identity<PaidAdsAnalyticsResponse>();

/**
 * Cast schema for mapping API responses to the PaidAdsAnalyticsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const paidAdsAnalyticsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data', 'pagination', 'strictSeparationInvariant']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) =>
            v == null ? v : paidAdDailyMetricResponse.parse(v),
          )
        : (raw['data'] as any),
      pagination:
        raw['pagination'] == null
          ? raw['pagination']
          : paginationMetaResponse.parse(raw['pagination']),
      strictSeparationInvariant: raw['strictSeparationInvariant'],
    };
  },
  ['data', 'pagination', 'strictSeparationInvariant'],
);

/**
 * Cast schema for mapping the PaidAdsAnalyticsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const paidAdsAnalyticsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) =>
            v == null ? v : paidAdDailyMetricRequest.parse(v),
          )
        : (raw['data'] as any),
      pagination:
        raw['pagination'] == null
          ? raw['pagination']
          : paginationMetaRequest.parse(raw['pagination']),
      strictSeparationInvariant: raw['strictSeparationInvariant'],
    };
  },
  ['data', 'pagination', 'strictSeparationInvariant'],
);

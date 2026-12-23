import * as core from '../../core';
import {
  OrganicPostsAnalyticsReadyResponseBackfillPending,
  organicPostsAnalyticsReadyResponseBackfillPending,
} from './OrganicPostsAnalyticsReadyResponseBackfillPending';
import {
  OrganicPostMetricSnapshot,
  organicPostMetricSnapshot,
  organicPostMetricSnapshotRequest,
  organicPostMetricSnapshotResponse,
} from './OrganicPostMetricSnapshot';
import {
  PaginationMeta,
  paginationMeta,
  paginationMetaRequest,
  paginationMetaResponse,
} from './PaginationMeta';
import {
  OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant,
  organicPostsAnalyticsReadyResponseStrictSeparationInvariant,
} from './OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant';

/**
 * Strictly organic post-level analytics snapshots (unavailable metrics are null).
 */
export interface OrganicPostsAnalyticsReadyResponse {
  backfillPending: OrganicPostsAnalyticsReadyResponseBackfillPending;
  data: OrganicPostMetricSnapshot[];
  /** Opaque keyset pagination cursor metadata. */
  pagination: PaginationMeta;
  strictSeparationInvariant: OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant;
}

export namespace OrganicPostsAnalyticsReadyResponse {
  export type BackfillPending = OrganicPostsAnalyticsReadyResponseBackfillPending;
  export type StrictSeparationInvariant =
    OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant;
  export const StrictSeparationInvariant =
    OrganicPostsAnalyticsReadyResponseStrictSeparationInvariant;
}

/**
 * Cast schema for the OrganicPostsAnalyticsReadyResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const organicPostsAnalyticsReadyResponse =
  core.cast.identity<OrganicPostsAnalyticsReadyResponse>();

/**
 * Cast schema for mapping API responses to the OrganicPostsAnalyticsReadyResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const organicPostsAnalyticsReadyResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'backfillPending',
      'data',
      'pagination',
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
      backfillPending: raw['backfillPending'],
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) =>
            v == null ? v : organicPostMetricSnapshotResponse.parse(v),
          )
        : (raw['data'] as any),
      pagination:
        raw['pagination'] == null
          ? raw['pagination']
          : paginationMetaResponse.parse(raw['pagination']),
      strictSeparationInvariant: raw['strictSeparationInvariant'],
    };
  },
  ['backfillPending', 'data', 'pagination', 'strictSeparationInvariant'],
);

/**
 * Cast schema for mapping the OrganicPostsAnalyticsReadyResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const organicPostsAnalyticsReadyResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      backfillPending: raw['backfillPending'],
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) =>
            v == null ? v : organicPostMetricSnapshotRequest.parse(v),
          )
        : (raw['data'] as any),
      pagination:
        raw['pagination'] == null
          ? raw['pagination']
          : paginationMetaRequest.parse(raw['pagination']),
      strictSeparationInvariant: raw['strictSeparationInvariant'],
    };
  },
  ['backfillPending', 'data', 'pagination', 'strictSeparationInvariant'],
);

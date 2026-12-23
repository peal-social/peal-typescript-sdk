import * as core from '../../core';
import {
  OrganicAccountMetricSnapshot,
  organicAccountMetricSnapshot,
  organicAccountMetricSnapshotRequest,
  organicAccountMetricSnapshotResponse,
} from './OrganicAccountMetricSnapshot';
import {
  PaginationMeta,
  paginationMeta,
  paginationMetaRequest,
  paginationMetaResponse,
} from './PaginationMeta';
import {
  OrganicAccountsAnalyticsResponseStrictSeparationInvariant,
  organicAccountsAnalyticsResponseStrictSeparationInvariant,
} from './OrganicAccountsAnalyticsResponseStrictSeparationInvariant';

/**
 * Strictly organic account-level analytics snapshots.
 */
export interface OrganicAccountsAnalyticsResponse {
  data: OrganicAccountMetricSnapshot[];
  /** Opaque keyset pagination cursor metadata. */
  pagination: PaginationMeta;
  strictSeparationInvariant: OrganicAccountsAnalyticsResponseStrictSeparationInvariant;
}

export namespace OrganicAccountsAnalyticsResponse {
  export type StrictSeparationInvariant = OrganicAccountsAnalyticsResponseStrictSeparationInvariant;
  export const StrictSeparationInvariant =
    OrganicAccountsAnalyticsResponseStrictSeparationInvariant;
}

/**
 * Cast schema for the OrganicAccountsAnalyticsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const organicAccountsAnalyticsResponse =
  core.cast.identity<OrganicAccountsAnalyticsResponse>();

/**
 * Cast schema for mapping API responses to the OrganicAccountsAnalyticsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const organicAccountsAnalyticsResponseResponse = core.cast.object(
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
            v == null ? v : organicAccountMetricSnapshotResponse.parse(v),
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
 * Cast schema for mapping the OrganicAccountsAnalyticsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const organicAccountsAnalyticsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) =>
            v == null ? v : organicAccountMetricSnapshotRequest.parse(v),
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

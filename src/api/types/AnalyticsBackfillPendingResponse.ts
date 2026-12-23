import * as core from '../../core';
import {
  AnalyticsBackfillPendingResponseBackfillPending,
  analyticsBackfillPendingResponseBackfillPending,
} from './AnalyticsBackfillPendingResponseBackfillPending';
import {
  AnalyticsBackfillPendingResponseStrictSeparationInvariant,
  analyticsBackfillPendingResponseStrictSeparationInvariant,
} from './AnalyticsBackfillPendingResponseStrictSeparationInvariant';

/**
 * HTTP 202 response indicating initial analytics backfill is in progress.
 */
export interface AnalyticsBackfillPendingResponse {
  backfillJobId: string;
  backfillPending: AnalyticsBackfillPendingResponseBackfillPending;
  estimatedReadyInSeconds: number;
  strictSeparationInvariant: AnalyticsBackfillPendingResponseStrictSeparationInvariant;
}

export namespace AnalyticsBackfillPendingResponse {
  export type BackfillPending = AnalyticsBackfillPendingResponseBackfillPending;
  export type StrictSeparationInvariant = AnalyticsBackfillPendingResponseStrictSeparationInvariant;
  export const StrictSeparationInvariant =
    AnalyticsBackfillPendingResponseStrictSeparationInvariant;
}

/**
 * Cast schema for the AnalyticsBackfillPendingResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const analyticsBackfillPendingResponse =
  core.cast.identity<AnalyticsBackfillPendingResponse>();

/**
 * Cast schema for mapping API responses to the AnalyticsBackfillPendingResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const analyticsBackfillPendingResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'backfillJobId',
      'backfillPending',
      'estimatedReadyInSeconds',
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
      backfillJobId: raw['backfillJobId'],
      backfillPending: raw['backfillPending'],
      estimatedReadyInSeconds: raw['estimatedReadyInSeconds'],
      strictSeparationInvariant: raw['strictSeparationInvariant'],
    };
  },
  ['backfillJobId', 'backfillPending', 'estimatedReadyInSeconds', 'strictSeparationInvariant'],
);

/**
 * Cast schema for mapping the AnalyticsBackfillPendingResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const analyticsBackfillPendingResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      backfillJobId: raw['backfillJobId'],
      backfillPending: raw['backfillPending'],
      estimatedReadyInSeconds: raw['estimatedReadyInSeconds'],
      strictSeparationInvariant: raw['strictSeparationInvariant'],
    };
  },
  ['backfillJobId', 'backfillPending', 'estimatedReadyInSeconds', 'strictSeparationInvariant'],
);

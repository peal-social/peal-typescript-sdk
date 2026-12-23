import * as core from '../../../../core';
import {
  AnalyticsDeltaPage,
  analyticsDeltaPage,
  analyticsDeltaPageRequest,
  analyticsDeltaPageResponse,
} from '../../../types/AnalyticsDeltaPage';

export interface GetDeltaAnalyticsResponse {
  /** Cursor-based incremental analytics delta page strictly separating organic snapshots and paid ad metrics. */
  data: AnalyticsDeltaPage;
}

/**
 * Cast schema for the GetDeltaAnalyticsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getDeltaAnalyticsResponse = core.cast.identity<GetDeltaAnalyticsResponse>();

/**
 * Cast schema for mapping API responses to the GetDeltaAnalyticsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getDeltaAnalyticsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: raw['data'] == null ? raw['data'] : analyticsDeltaPageResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the GetDeltaAnalyticsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getDeltaAnalyticsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data: raw['data'] == null ? raw['data'] : analyticsDeltaPageRequest.parse(raw['data']),
    };
  },
  ['data'],
);

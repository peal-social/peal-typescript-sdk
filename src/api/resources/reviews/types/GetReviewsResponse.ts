import * as core from '../../../../core';
import {
  GetReviewsResponseBatchesValue,
  getReviewsResponseBatchesValue,
  getReviewsResponseBatchesValueRequest,
  getReviewsResponseBatchesValueResponse,
} from './GetReviewsResponseBatchesValue';

export interface GetReviewsResponse {
  batches: Record<string, GetReviewsResponseBatchesValue>;
}

/**
 * Cast schema for the GetReviewsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getReviewsResponse = core.cast.identity<GetReviewsResponse>();

/**
 * Cast schema for mapping API responses to the GetReviewsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getReviewsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['batches']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      batches:
        raw['batches'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['batches'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getReviewsResponseBatchesValueResponse.parse(v),
              ]),
            )
          : (raw['batches'] as any),
    };
  },
  ['batches'],
);

/**
 * Cast schema for mapping the GetReviewsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getReviewsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      batches:
        raw['batches'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['batches'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getReviewsResponseBatchesValueRequest.parse(v),
              ]),
            )
          : (raw['batches'] as any),
    };
  },
  ['batches'],
);

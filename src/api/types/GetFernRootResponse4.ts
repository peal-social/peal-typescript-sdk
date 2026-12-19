import * as core from '../../core';
import {
  GetFernRootResponseBatchesValue,
  getFernRootResponseBatchesValue,
  getFernRootResponseBatchesValueRequest,
  getFernRootResponseBatchesValueResponse,
} from './GetFernRootResponseBatchesValue';

export interface GetFernRootResponse4 {
  batches: Record<string, GetFernRootResponseBatchesValue>;
}

/**
 * Cast schema for the GetFernRootResponse4 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponse4 = core.cast.identity<GetFernRootResponse4>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponse4 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponse4Response = core.cast.object(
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
                v == null ? v : getFernRootResponseBatchesValueResponse.parse(v),
              ]),
            )
          : (raw['batches'] as any),
    };
  },
  ['batches'],
);

/**
 * Cast schema for mapping the GetFernRootResponse4 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponse4Request = core.cast.object(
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
                v == null ? v : getFernRootResponseBatchesValueRequest.parse(v),
              ]),
            )
          : (raw['batches'] as any),
    };
  },
  ['batches'],
);

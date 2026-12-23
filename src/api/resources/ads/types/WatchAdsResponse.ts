import * as core from '../../../../core';

export interface WatchAdsResponse {
  id?: string | null;
  event: string;
  data: string;
}

/**
 * Cast schema for the WatchAdsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const watchAdsResponse = core.cast.identity<WatchAdsResponse>();

/**
 * Cast schema for mapping API responses to the WatchAdsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const watchAdsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'event', 'data']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, id: raw['id'], event: raw['event'], data: raw['data'] };
  },
  ['event', 'data'],
);

/**
 * Cast schema for mapping the WatchAdsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const watchAdsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], event: raw['event'], data: raw['data'] };
  },
  ['event', 'data'],
);

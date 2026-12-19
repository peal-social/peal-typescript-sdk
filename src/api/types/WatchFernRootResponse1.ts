import * as core from '../../core';

export interface WatchFernRootResponse1 {
  id?: string | null;
  event: string;
  data: string;
}

/**
 * Cast schema for the WatchFernRootResponse1 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const watchFernRootResponse1 = core.cast.identity<WatchFernRootResponse1>();

/**
 * Cast schema for mapping API responses to the WatchFernRootResponse1 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const watchFernRootResponse1Response = core.cast.object(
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
 * Cast schema for mapping the WatchFernRootResponse1 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const watchFernRootResponse1Request = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], event: raw['event'], data: raw['data'] };
  },
  ['event', 'data'],
);

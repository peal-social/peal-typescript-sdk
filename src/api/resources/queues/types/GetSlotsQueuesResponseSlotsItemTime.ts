import * as core from '../../../../core';

export interface GetSlotsQueuesResponseSlotsItemTime {
  hour: number;
  minute: number;
}

/**
 * Cast schema for the GetSlotsQueuesResponseSlotsItemTime model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getSlotsQueuesResponseSlotsItemTime =
  core.cast.identity<GetSlotsQueuesResponseSlotsItemTime>();

/**
 * Cast schema for mapping API responses to the GetSlotsQueuesResponseSlotsItemTime application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getSlotsQueuesResponseSlotsItemTimeResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['hour', 'minute']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, hour: raw['hour'], minute: raw['minute'] };
  },
  ['hour', 'minute'],
);

/**
 * Cast schema for mapping the GetSlotsQueuesResponseSlotsItemTime application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getSlotsQueuesResponseSlotsItemTimeRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { hour: raw['hour'], minute: raw['minute'] };
  },
  ['hour', 'minute'],
);

import * as core from '../../../../core';

/**
 * Payload for idempotent upsert of a customer profile by `externalId`.
 */
export interface UpsertProfileBody {
  displayName: string;
  metadata?: Record<string, string>;
  timeZone?: string;
}

/**
 * Cast schema for the UpsertProfileBody model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const upsertProfileBody = core.cast.identity<UpsertProfileBody>();

/**
 * Cast schema for mapping API responses to the UpsertProfileBody application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const upsertProfileBodyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['displayName', 'metadata', 'timeZone']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      displayName: raw['displayName'],
      metadata: raw['metadata'],
      timeZone: raw['timeZone'],
    };
  },
  ['displayName'],
);

/**
 * Cast schema for mapping the UpsertProfileBody application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const upsertProfileBodyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      displayName: raw['displayName'],
      metadata: raw['metadata'],
      timeZone: raw['timeZone'],
    };
  },
  ['displayName'],
);

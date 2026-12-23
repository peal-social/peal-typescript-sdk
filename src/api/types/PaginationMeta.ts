import * as core from '../../core';

/**
 * Opaque keyset pagination cursor metadata.
 */
export interface PaginationMeta {
  hasMore: boolean;
  nextCursor: string | null;
}

/**
 * Cast schema for the PaginationMeta model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const paginationMeta = core.cast.identity<PaginationMeta>();

/**
 * Cast schema for mapping API responses to the PaginationMeta application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const paginationMetaResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['hasMore', 'nextCursor']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, hasMore: raw['hasMore'], nextCursor: raw['nextCursor'] };
  },
  ['hasMore', 'nextCursor'],
);

/**
 * Cast schema for mapping the PaginationMeta application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const paginationMetaRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { hasMore: raw['hasMore'], nextCursor: raw['nextCursor'] };
  },
  ['hasMore', 'nextCursor'],
);

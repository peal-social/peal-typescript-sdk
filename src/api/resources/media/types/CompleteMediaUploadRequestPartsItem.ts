import * as core from '../../../../core';

export interface CompleteMediaUploadRequestPartsItem {
  etag: string;
  partNumber: number;
}

/**
 * Cast schema for the CompleteMediaUploadRequestPartsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const completeMediaUploadRequestPartsItem =
  core.cast.identity<CompleteMediaUploadRequestPartsItem>();

/**
 * Cast schema for mapping API responses to the CompleteMediaUploadRequestPartsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const completeMediaUploadRequestPartsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['etag', 'partNumber']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, etag: raw['etag'], partNumber: raw['partNumber'] };
  },
  ['etag', 'partNumber'],
);

/**
 * Cast schema for mapping the CompleteMediaUploadRequestPartsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const completeMediaUploadRequestPartsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { etag: raw['etag'], partNumber: raw['partNumber'] };
  },
  ['etag', 'partNumber'],
);

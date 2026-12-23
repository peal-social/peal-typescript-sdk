import * as core from '../../../../core';

export interface ResignUploadPartsMediaResponseDataPartsItem {
  partNumber: number;
  uploadUrl: string;
}

/**
 * Cast schema for the ResignUploadPartsMediaResponseDataPartsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const resignUploadPartsMediaResponseDataPartsItem =
  core.cast.identity<ResignUploadPartsMediaResponseDataPartsItem>();

/**
 * Cast schema for mapping API responses to the ResignUploadPartsMediaResponseDataPartsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const resignUploadPartsMediaResponseDataPartsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['partNumber', 'uploadUrl']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, partNumber: raw['partNumber'], uploadUrl: raw['uploadUrl'] };
  },
  ['partNumber', 'uploadUrl'],
);

/**
 * Cast schema for mapping the ResignUploadPartsMediaResponseDataPartsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const resignUploadPartsMediaResponseDataPartsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { partNumber: raw['partNumber'], uploadUrl: raw['uploadUrl'] };
  },
  ['partNumber', 'uploadUrl'],
);

import * as core from '../../core';

export interface InitiateMediaUploadResponsePartsItem {
  partNumber: number;
  uploadUrl: string;
}

/**
 * Cast schema for the InitiateMediaUploadResponsePartsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const initiateMediaUploadResponsePartsItem =
  core.cast.identity<InitiateMediaUploadResponsePartsItem>();

/**
 * Cast schema for mapping API responses to the InitiateMediaUploadResponsePartsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const initiateMediaUploadResponsePartsItemResponse = core.cast.object(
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
 * Cast schema for mapping the InitiateMediaUploadResponsePartsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const initiateMediaUploadResponsePartsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { partNumber: raw['partNumber'], uploadUrl: raw['uploadUrl'] };
  },
  ['partNumber', 'uploadUrl'],
);

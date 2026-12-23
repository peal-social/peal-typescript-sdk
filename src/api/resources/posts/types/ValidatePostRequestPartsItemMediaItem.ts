import * as core from '../../../../core';
import { MediaType, mediaType } from '../../../types/MediaType';

export interface ValidatePostRequestPartsItemMediaItem {
  altText?: string;
  byteSize: number;
  /** Supported media MIME types across Peal's 8 social platforms. */
  contentType: MediaType;
  durationMs?: number;
  height?: number;
  width?: number;
}

/**
 * Cast schema for the ValidatePostRequestPartsItemMediaItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const validatePostRequestPartsItemMediaItem =
  core.cast.identity<ValidatePostRequestPartsItemMediaItem>();

/**
 * Cast schema for mapping API responses to the ValidatePostRequestPartsItemMediaItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const validatePostRequestPartsItemMediaItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'altText',
      'byteSize',
      'contentType',
      'durationMs',
      'height',
      'width',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      altText: raw['altText'],
      byteSize: raw['byteSize'],
      contentType: raw['contentType'],
      durationMs: raw['durationMs'],
      height: raw['height'],
      width: raw['width'],
    };
  },
  ['byteSize', 'contentType'],
);

/**
 * Cast schema for mapping the ValidatePostRequestPartsItemMediaItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const validatePostRequestPartsItemMediaItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      altText: raw['altText'],
      byteSize: raw['byteSize'],
      contentType: raw['contentType'],
      durationMs: raw['durationMs'],
      height: raw['height'],
      width: raw['width'],
    };
  },
  ['byteSize', 'contentType'],
);

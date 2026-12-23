import * as core from '../../core';
import { MediaType, mediaType } from './MediaType';

export interface ReserveMediaUploadInput {
  byteSize: number;
  /** Supported media MIME types across Peal's 8 social platforms. */
  contentType: MediaType;
  fileName: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  mediaId: string;
  storageKey: string;
  uploadId?: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the ReserveMediaUploadInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const reserveMediaUploadInput = core.cast.identity<ReserveMediaUploadInput>();

/**
 * Cast schema for mapping API responses to the ReserveMediaUploadInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const reserveMediaUploadInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'byteSize',
      'contentType',
      'fileName',
      'mediaId',
      'storageKey',
      'uploadId',
      'workspaceId',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      byteSize: raw['byteSize'],
      contentType: raw['contentType'],
      fileName: raw['fileName'],
      mediaId: raw['mediaId'],
      storageKey: raw['storageKey'],
      uploadId: raw['uploadId'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['byteSize', 'contentType', 'fileName', 'mediaId', 'storageKey', 'workspaceId'],
);

/**
 * Cast schema for mapping the ReserveMediaUploadInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const reserveMediaUploadInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      byteSize: raw['byteSize'],
      contentType: raw['contentType'],
      fileName: raw['fileName'],
      mediaId: raw['mediaId'],
      storageKey: raw['storageKey'],
      uploadId: raw['uploadId'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['byteSize', 'contentType', 'fileName', 'mediaId', 'storageKey', 'workspaceId'],
);

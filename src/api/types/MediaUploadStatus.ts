import * as core from '../../core';
import { MediaUploadStatusStatus, mediaUploadStatusStatus } from './MediaUploadStatusStatus';

/**
 * Finalized or aborted media upload state.
 */
export interface MediaUploadStatus {
  mediaId: string;
  objectKey: string;
  publicUrl: string;
  status: MediaUploadStatusStatus;
}

export namespace MediaUploadStatus {
  export type Status = MediaUploadStatusStatus;
  export const Status = MediaUploadStatusStatus;
}

/**
 * Cast schema for the MediaUploadStatus model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const mediaUploadStatus = core.cast.identity<MediaUploadStatus>();

/**
 * Cast schema for mapping API responses to the MediaUploadStatus application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const mediaUploadStatusResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['mediaId', 'objectKey', 'publicUrl', 'status']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      mediaId: raw['mediaId'],
      objectKey: raw['objectKey'],
      publicUrl: raw['publicUrl'],
      status: raw['status'],
    };
  },
  ['mediaId', 'objectKey', 'publicUrl', 'status'],
);

/**
 * Cast schema for mapping the MediaUploadStatus application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const mediaUploadStatusRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      mediaId: raw['mediaId'],
      objectKey: raw['objectKey'],
      publicUrl: raw['publicUrl'],
      status: raw['status'],
    };
  },
  ['mediaId', 'objectKey', 'publicUrl', 'status'],
);

import * as core from '../../../../core';
import {
  MediaUploadStatus,
  mediaUploadStatus,
  mediaUploadStatusRequest,
  mediaUploadStatusResponse,
} from '../../../types/MediaUploadStatus';

export interface AbortUploadMediaResponse {
  /** Finalized or aborted media upload state. */
  data: MediaUploadStatus;
}

/**
 * Cast schema for the AbortUploadMediaResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const abortUploadMediaResponse = core.cast.identity<AbortUploadMediaResponse>();

/**
 * Cast schema for mapping API responses to the AbortUploadMediaResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const abortUploadMediaResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: raw['data'] == null ? raw['data'] : mediaUploadStatusResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the AbortUploadMediaResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const abortUploadMediaResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data: raw['data'] == null ? raw['data'] : mediaUploadStatusRequest.parse(raw['data']),
    };
  },
  ['data'],
);

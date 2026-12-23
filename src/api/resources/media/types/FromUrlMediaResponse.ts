import * as core from '../../../../core';
import {
  MediaUploadStatus,
  mediaUploadStatus,
  mediaUploadStatusRequest,
  mediaUploadStatusResponse,
} from '../../../types/MediaUploadStatus';

export interface FromUrlMediaResponse {
  /** Finalized or aborted media upload state. */
  data: MediaUploadStatus;
}

/**
 * Cast schema for the FromUrlMediaResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const fromUrlMediaResponse = core.cast.identity<FromUrlMediaResponse>();

/**
 * Cast schema for mapping API responses to the FromUrlMediaResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const fromUrlMediaResponseResponse = core.cast.object(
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
 * Cast schema for mapping the FromUrlMediaResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const fromUrlMediaResponseRequest = core.cast.object(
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

import * as core from '../../../../core';
import {
  InitiateMediaUploadResponse,
  initiateMediaUploadResponse,
  initiateMediaUploadResponseRequest,
  initiateMediaUploadResponseResponse,
} from '../../../types/InitiateMediaUploadResponse';

export interface InitiateUploadMediaResponse {
  /** Presigned single PUT or S3 multipart upload instructions (zero API buffering). */
  data: InitiateMediaUploadResponse;
}

/**
 * Cast schema for the InitiateUploadMediaResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const initiateUploadMediaResponse = core.cast.identity<InitiateUploadMediaResponse>();

/**
 * Cast schema for mapping API responses to the InitiateUploadMediaResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const initiateUploadMediaResponseResponse = core.cast.object(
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
      data:
        raw['data'] == null ? raw['data'] : initiateMediaUploadResponseResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the InitiateUploadMediaResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const initiateUploadMediaResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data:
        raw['data'] == null ? raw['data'] : initiateMediaUploadResponseRequest.parse(raw['data']),
    };
  },
  ['data'],
);

import * as core from '../../../../core';
import { MediaType, mediaType } from '../../../types/MediaType';

/**
 * Request payload to initiate a direct presigned single PUT or S3 multipart upload.
 */
export interface InitiateMediaUploadRequest {
  byteSize: number;
  fileName: string;
  /** Supported media MIME types across Peal's 8 social platforms. */
  mimeType: MediaType;
  multipart?: boolean;
  partSizeBytes?: number;
  profileId?: string;
}

/**
 * Cast schema for the InitiateMediaUploadRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const initiateMediaUploadRequest = core.cast.identity<InitiateMediaUploadRequest>();

/**
 * Cast schema for mapping API responses to the InitiateMediaUploadRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const initiateMediaUploadRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'byteSize',
      'fileName',
      'mimeType',
      'multipart',
      'partSizeBytes',
      'profileId',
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
      fileName: raw['fileName'],
      mimeType: raw['mimeType'],
      multipart: raw['multipart'],
      partSizeBytes: raw['partSizeBytes'],
      profileId: raw['profileId'],
    };
  },
  ['byteSize', 'fileName', 'mimeType'],
);

/**
 * Cast schema for mapping the InitiateMediaUploadRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const initiateMediaUploadRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      byteSize: raw['byteSize'],
      fileName: raw['fileName'],
      mimeType: raw['mimeType'],
      multipart: raw['multipart'],
      partSizeBytes: raw['partSizeBytes'],
      profileId: raw['profileId'],
    };
  },
  ['byteSize', 'fileName', 'mimeType'],
);

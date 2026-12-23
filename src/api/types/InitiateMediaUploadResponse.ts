import * as core from '../../core';
import {
  InitiateMediaUploadResponsePartsItem,
  initiateMediaUploadResponsePartsItem,
  initiateMediaUploadResponsePartsItemRequest,
  initiateMediaUploadResponsePartsItemResponse,
} from './InitiateMediaUploadResponsePartsItem';
import {
  InitiateMediaUploadResponseUploadMode,
  initiateMediaUploadResponseUploadMode,
} from './InitiateMediaUploadResponseUploadMode';
import {
  InitiateMediaUploadResponseZeroRecompression,
  initiateMediaUploadResponseZeroRecompression,
} from './InitiateMediaUploadResponseZeroRecompression';
import { InitiateMediaUploadResponseParts } from './InitiateMediaUploadResponseParts';

/**
 * Presigned single PUT or S3 multipart upload instructions (zero API buffering).
 */
export interface InitiateMediaUploadResponse {
  bucket: string;
  expiresInSeconds: number;
  headers?: Record<string, string>;
  mediaId: string;
  objectKey: string;
  partSizeBytes?: number;
  parts?: InitiateMediaUploadResponsePartsItem[];
  publicUrl: string;
  uploadId?: string;
  uploadMode: InitiateMediaUploadResponseUploadMode;
  uploadUrl?: string;
  zeroRecompression: InitiateMediaUploadResponseZeroRecompression;
}

export namespace InitiateMediaUploadResponse {
  export type Parts = InitiateMediaUploadResponseParts;
  export namespace Parts {
    export type Item = InitiateMediaUploadResponsePartsItem;
  }
  export type UploadMode = InitiateMediaUploadResponseUploadMode;
  export const UploadMode = InitiateMediaUploadResponseUploadMode;
  export type ZeroRecompression = InitiateMediaUploadResponseZeroRecompression;
}

/**
 * Cast schema for the InitiateMediaUploadResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const initiateMediaUploadResponse = core.cast.identity<InitiateMediaUploadResponse>();

/**
 * Cast schema for mapping API responses to the InitiateMediaUploadResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const initiateMediaUploadResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'bucket',
      'expiresInSeconds',
      'headers',
      'mediaId',
      'objectKey',
      'partSizeBytes',
      'parts',
      'publicUrl',
      'uploadId',
      'uploadMode',
      'uploadUrl',
      'zeroRecompression',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      bucket: raw['bucket'],
      expiresInSeconds: raw['expiresInSeconds'],
      headers: raw['headers'],
      mediaId: raw['mediaId'],
      objectKey: raw['objectKey'],
      partSizeBytes: raw['partSizeBytes'],
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : initiateMediaUploadResponsePartsItemResponse.parse(v),
          )
        : (raw['parts'] as any),
      publicUrl: raw['publicUrl'],
      uploadId: raw['uploadId'],
      uploadMode: raw['uploadMode'],
      uploadUrl: raw['uploadUrl'],
      zeroRecompression: raw['zeroRecompression'],
    };
  },
  [
    'bucket',
    'expiresInSeconds',
    'mediaId',
    'objectKey',
    'publicUrl',
    'uploadMode',
    'zeroRecompression',
  ],
);

/**
 * Cast schema for mapping the InitiateMediaUploadResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const initiateMediaUploadResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      bucket: raw['bucket'],
      expiresInSeconds: raw['expiresInSeconds'],
      headers: raw['headers'],
      mediaId: raw['mediaId'],
      objectKey: raw['objectKey'],
      partSizeBytes: raw['partSizeBytes'],
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : initiateMediaUploadResponsePartsItemRequest.parse(v),
          )
        : (raw['parts'] as any),
      publicUrl: raw['publicUrl'],
      uploadId: raw['uploadId'],
      uploadMode: raw['uploadMode'],
      uploadUrl: raw['uploadUrl'],
      zeroRecompression: raw['zeroRecompression'],
    };
  },
  [
    'bucket',
    'expiresInSeconds',
    'mediaId',
    'objectKey',
    'publicUrl',
    'uploadMode',
    'zeroRecompression',
  ],
);

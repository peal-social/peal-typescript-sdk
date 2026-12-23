import * as core from '../../../../core';
import {
  CompleteMediaUploadRequestPartsItem,
  completeMediaUploadRequestPartsItem,
  completeMediaUploadRequestPartsItemRequest,
  completeMediaUploadRequestPartsItemResponse,
} from './CompleteMediaUploadRequestPartsItem';
import { CompleteMediaUploadRequestParts } from '../../../types/CompleteMediaUploadRequestParts';

/**
 * Payload completing a single PUT or S3 multipart media upload.
 */
export interface CompleteMediaUploadRequest {
  parts?: CompleteMediaUploadRequestPartsItem[];
  sha256?: string;
}

export namespace CompleteMediaUploadRequest {
  export type Parts = CompleteMediaUploadRequestParts;
  export namespace Parts {
    export type Item = CompleteMediaUploadRequestPartsItem;
  }
}

/**
 * Cast schema for the CompleteMediaUploadRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const completeMediaUploadRequest = core.cast.identity<CompleteMediaUploadRequest>();

/**
 * Cast schema for mapping API responses to the CompleteMediaUploadRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const completeMediaUploadRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['parts', 'sha256']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    parts: Array.isArray(raw['parts'])
      ? (raw['parts'] as any[]).map((v: any) =>
          v == null ? v : completeMediaUploadRequestPartsItemResponse.parse(v),
        )
      : (raw['parts'] as any),
    sha256: raw['sha256'],
  };
}, []);

/**
 * Cast schema for mapping the CompleteMediaUploadRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const completeMediaUploadRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    parts: Array.isArray(raw['parts'])
      ? (raw['parts'] as any[]).map((v: any) =>
          v == null ? v : completeMediaUploadRequestPartsItemRequest.parse(v),
        )
      : (raw['parts'] as any),
    sha256: raw['sha256'],
  };
}, []);

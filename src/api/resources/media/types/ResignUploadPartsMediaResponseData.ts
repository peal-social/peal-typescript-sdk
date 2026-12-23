import * as core from '../../../../core';
import {
  ResignUploadPartsMediaResponseDataPartsItem,
  resignUploadPartsMediaResponseDataPartsItem,
  resignUploadPartsMediaResponseDataPartsItemRequest,
  resignUploadPartsMediaResponseDataPartsItemResponse,
} from './ResignUploadPartsMediaResponseDataPartsItem';
import { ResignUploadPartsMediaResponseDataParts } from '../../../types/ResignUploadPartsMediaResponseDataParts';

export interface ResignUploadPartsMediaResponseData {
  parts: ResignUploadPartsMediaResponseDataPartsItem[];
}

export namespace ResignUploadPartsMediaResponseData {
  export type Parts = ResignUploadPartsMediaResponseDataParts;
  export namespace Parts {
    export type Item = ResignUploadPartsMediaResponseDataPartsItem;
  }
}

/**
 * Cast schema for the ResignUploadPartsMediaResponseData model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const resignUploadPartsMediaResponseData =
  core.cast.identity<ResignUploadPartsMediaResponseData>();

/**
 * Cast schema for mapping API responses to the ResignUploadPartsMediaResponseData application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const resignUploadPartsMediaResponseDataResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['parts']);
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
            v == null ? v : resignUploadPartsMediaResponseDataPartsItemResponse.parse(v),
          )
        : (raw['parts'] as any),
    };
  },
  ['parts'],
);

/**
 * Cast schema for mapping the ResignUploadPartsMediaResponseData application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const resignUploadPartsMediaResponseDataRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : resignUploadPartsMediaResponseDataPartsItemRequest.parse(v),
          )
        : (raw['parts'] as any),
    };
  },
  ['parts'],
);

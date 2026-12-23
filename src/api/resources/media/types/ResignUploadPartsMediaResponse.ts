import * as core from '../../../../core';
import {
  ResignUploadPartsMediaResponseData,
  resignUploadPartsMediaResponseData,
  resignUploadPartsMediaResponseDataRequest,
  resignUploadPartsMediaResponseDataResponse,
} from './ResignUploadPartsMediaResponseData';
import { ResignUploadPartsMediaResponseDataParts } from '../../../types/ResignUploadPartsMediaResponseDataParts';
import { ResignUploadPartsMediaResponseDataPartsItem } from './ResignUploadPartsMediaResponseDataPartsItem';

export interface ResignUploadPartsMediaResponse {
  data: ResignUploadPartsMediaResponseData;
}

export namespace ResignUploadPartsMediaResponse {
  export interface Data {
    parts: ResignUploadPartsMediaResponseData['parts'];
  }
  export namespace Data {
    export type Parts = ResignUploadPartsMediaResponseDataParts;
    export namespace Parts {
      export type Item = ResignUploadPartsMediaResponseDataPartsItem;
    }
  }
}

/**
 * Cast schema for the ResignUploadPartsMediaResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const resignUploadPartsMediaResponse = core.cast.identity<ResignUploadPartsMediaResponse>();

/**
 * Cast schema for mapping API responses to the ResignUploadPartsMediaResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const resignUploadPartsMediaResponseResponse = core.cast.object(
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
        raw['data'] == null
          ? raw['data']
          : resignUploadPartsMediaResponseDataResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the ResignUploadPartsMediaResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const resignUploadPartsMediaResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data:
        raw['data'] == null
          ? raw['data']
          : resignUploadPartsMediaResponseDataRequest.parse(raw['data']),
    };
  },
  ['data'],
);

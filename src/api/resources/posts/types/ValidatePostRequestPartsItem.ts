import * as core from '../../../../core';
import {
  ValidatePostRequestPartsItemMediaItem,
  validatePostRequestPartsItemMediaItem,
  validatePostRequestPartsItemMediaItemRequest,
  validatePostRequestPartsItemMediaItemResponse,
} from './ValidatePostRequestPartsItemMediaItem';
import { ValidatePostRequestPartsItemMedia } from '../../../types/ValidatePostRequestPartsItemMedia';

export interface ValidatePostRequestPartsItem {
  media?: ValidatePostRequestPartsItemMediaItem[];
  text: string;
}

export namespace ValidatePostRequestPartsItem {
  export type Media = ValidatePostRequestPartsItemMedia;
  export namespace Media {
    export type Item = ValidatePostRequestPartsItemMediaItem;
  }
}

/**
 * Cast schema for the ValidatePostRequestPartsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const validatePostRequestPartsItem = core.cast.identity<ValidatePostRequestPartsItem>();

/**
 * Cast schema for mapping API responses to the ValidatePostRequestPartsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const validatePostRequestPartsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['media', 'text']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      media: Array.isArray(raw['media'])
        ? (raw['media'] as any[]).map((v: any) =>
            v == null ? v : validatePostRequestPartsItemMediaItemResponse.parse(v),
          )
        : (raw['media'] as any),
      text: raw['text'],
    };
  },
  ['text'],
);

/**
 * Cast schema for mapping the ValidatePostRequestPartsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const validatePostRequestPartsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      media: Array.isArray(raw['media'])
        ? (raw['media'] as any[]).map((v: any) =>
            v == null ? v : validatePostRequestPartsItemMediaItemRequest.parse(v),
          )
        : (raw['media'] as any),
      text: raw['text'],
    };
  },
  ['text'],
);

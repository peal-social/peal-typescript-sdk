import * as core from '../../../../core';
import {
  ValidatePostRequestPartsItem,
  validatePostRequestPartsItem,
  validatePostRequestPartsItemRequest,
  validatePostRequestPartsItemResponse,
} from './ValidatePostRequestPartsItem';
import {
  ValidatePostRequestTargetsItem,
  validatePostRequestTargetsItem,
  validatePostRequestTargetsItemRequest,
  validatePostRequestTargetsItemResponse,
} from './ValidatePostRequestTargetsItem';
import { ValidatePostRequestParts } from '../../../types/ValidatePostRequestParts';
import { ValidatePostRequestTargets } from '../../../types/ValidatePostRequestTargets';
import { ValidatePostRequestPartsItemMedia } from '../../../types/ValidatePostRequestPartsItemMedia';
import { ValidatePostRequestPartsItemMediaItem } from './ValidatePostRequestPartsItemMediaItem';

/**
 * Pre-flight validation payload checked against platform text, media, disclosure, and billing rules.
 */
export interface ValidatePostRequest {
  parts: ValidatePostRequestPartsItem[];
  targets: ValidatePostRequestTargetsItem[];
}

export namespace ValidatePostRequest {
  export type Parts = ValidatePostRequestParts;
  export namespace Parts {
    export type Item = ValidatePostRequestPartsItem;
    export namespace Item {
      export type Media = ValidatePostRequestPartsItemMedia;
      export namespace Media {
        export type Item = ValidatePostRequestPartsItemMediaItem;
      }
    }
  }
  export type Targets = ValidatePostRequestTargets;
  export namespace Targets {
    export type Item = ValidatePostRequestTargetsItem;
  }
}

/**
 * Cast schema for the ValidatePostRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const validatePostRequest = core.cast.identity<ValidatePostRequest>();

/**
 * Cast schema for mapping API responses to the ValidatePostRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const validatePostRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['parts', 'targets']);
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
            v == null ? v : validatePostRequestPartsItemResponse.parse(v),
          )
        : (raw['parts'] as any),
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : validatePostRequestTargetsItemResponse.parse(v),
          )
        : (raw['targets'] as any),
    };
  },
  ['parts', 'targets'],
);

/**
 * Cast schema for mapping the ValidatePostRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const validatePostRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : validatePostRequestPartsItemRequest.parse(v),
          )
        : (raw['parts'] as any),
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : validatePostRequestTargetsItemRequest.parse(v),
          )
        : (raw['targets'] as any),
    };
  },
  ['parts', 'targets'],
);

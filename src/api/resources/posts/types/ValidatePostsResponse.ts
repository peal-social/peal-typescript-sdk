import * as core from '../../../../core';
import {
  ValidatePostResponse,
  validatePostResponse,
  validatePostResponseRequest,
  validatePostResponseResponse,
} from '../../../types/ValidatePostResponse';

export interface ValidatePostsResponse {
  /** Pre-flight validation report without mutating state or dispatching upstream calls. */
  data: ValidatePostResponse;
}

/**
 * Cast schema for the ValidatePostsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const validatePostsResponse = core.cast.identity<ValidatePostsResponse>();

/**
 * Cast schema for mapping API responses to the ValidatePostsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const validatePostsResponseResponse = core.cast.object(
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
      data: raw['data'] == null ? raw['data'] : validatePostResponseResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the ValidatePostsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const validatePostsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data: raw['data'] == null ? raw['data'] : validatePostResponseRequest.parse(raw['data']),
    };
  },
  ['data'],
);

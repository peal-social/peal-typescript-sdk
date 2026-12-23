import * as core from '../../core';
import {
  ApiConflictErrorEncodedTag,
  apiConflictErrorEncodedTag,
} from './ApiConflictErrorEncodedTag';
import {
  ApiConflictErrorEncodedError,
  apiConflictErrorEncodedError,
  apiConflictErrorEncodedErrorRequest,
  apiConflictErrorEncodedErrorResponse,
} from './ApiConflictErrorEncodedError';

export const apiConflictErrorEncoded = core.cast.identity<ApiConflictErrorEncoded>();

export interface ApiConflictErrorEncoded {
  _tag: ApiConflictErrorEncodedTag;
  error: ApiConflictErrorEncodedError;
}

export const apiConflictErrorEncodedResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['_tag', 'error']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      _tag: raw['_tag'],
      error:
        raw['error'] == null
          ? raw['error']
          : apiConflictErrorEncodedErrorResponse.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export const apiConflictErrorEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      _tag: raw['_tag'],
      error:
        raw['error'] == null
          ? raw['error']
          : apiConflictErrorEncodedErrorRequest.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export namespace ApiConflictErrorEncoded {
  export type _Tag = ApiConflictErrorEncodedTag;
  export const _Tag = ApiConflictErrorEncodedTag;
  export interface Error_ {
    code: ApiConflictErrorEncodedError['code'];
    hint?: ApiConflictErrorEncodedError['hint'];
    message: ApiConflictErrorEncodedError['message'];
    retryable: ApiConflictErrorEncodedError['retryable'];
  }
}

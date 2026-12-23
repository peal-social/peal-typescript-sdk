import * as core from '../../core';
import {
  ApiUnauthorizedErrorEncodedTag,
  apiUnauthorizedErrorEncodedTag,
} from './ApiUnauthorizedErrorEncodedTag';
import {
  ApiUnauthorizedErrorEncodedError,
  apiUnauthorizedErrorEncodedError,
  apiUnauthorizedErrorEncodedErrorRequest,
  apiUnauthorizedErrorEncodedErrorResponse,
} from './ApiUnauthorizedErrorEncodedError';

export const apiUnauthorizedErrorEncoded = core.cast.identity<ApiUnauthorizedErrorEncoded>();

export interface ApiUnauthorizedErrorEncoded {
  _tag: ApiUnauthorizedErrorEncodedTag;
  error: ApiUnauthorizedErrorEncodedError;
}

export const apiUnauthorizedErrorEncodedResponse = core.cast.object(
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
          : apiUnauthorizedErrorEncodedErrorResponse.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export const apiUnauthorizedErrorEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      _tag: raw['_tag'],
      error:
        raw['error'] == null
          ? raw['error']
          : apiUnauthorizedErrorEncodedErrorRequest.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export namespace ApiUnauthorizedErrorEncoded {
  export type _Tag = ApiUnauthorizedErrorEncodedTag;
  export const _Tag = ApiUnauthorizedErrorEncodedTag;
  export interface Error_ {
    code: ApiUnauthorizedErrorEncodedError['code'];
    hint?: ApiUnauthorizedErrorEncodedError['hint'];
    message: ApiUnauthorizedErrorEncodedError['message'];
    retryable: ApiUnauthorizedErrorEncodedError['retryable'];
  }
}

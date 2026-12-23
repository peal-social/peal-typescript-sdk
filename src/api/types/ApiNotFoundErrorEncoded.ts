import * as core from '../../core';
import {
  ApiNotFoundErrorEncodedTag,
  apiNotFoundErrorEncodedTag,
} from './ApiNotFoundErrorEncodedTag';
import {
  ApiNotFoundErrorEncodedError,
  apiNotFoundErrorEncodedError,
  apiNotFoundErrorEncodedErrorRequest,
  apiNotFoundErrorEncodedErrorResponse,
} from './ApiNotFoundErrorEncodedError';

export const apiNotFoundErrorEncoded = core.cast.identity<ApiNotFoundErrorEncoded>();

export interface ApiNotFoundErrorEncoded {
  _tag: ApiNotFoundErrorEncodedTag;
  error: ApiNotFoundErrorEncodedError;
}

export const apiNotFoundErrorEncodedResponse = core.cast.object(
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
          : apiNotFoundErrorEncodedErrorResponse.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export const apiNotFoundErrorEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      _tag: raw['_tag'],
      error:
        raw['error'] == null
          ? raw['error']
          : apiNotFoundErrorEncodedErrorRequest.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export namespace ApiNotFoundErrorEncoded {
  export type _Tag = ApiNotFoundErrorEncodedTag;
  export const _Tag = ApiNotFoundErrorEncodedTag;
  export interface Error_ {
    code: ApiNotFoundErrorEncodedError['code'];
    hint?: ApiNotFoundErrorEncodedError['hint'];
    message: ApiNotFoundErrorEncodedError['message'];
    retryable: ApiNotFoundErrorEncodedError['retryable'];
  }
}

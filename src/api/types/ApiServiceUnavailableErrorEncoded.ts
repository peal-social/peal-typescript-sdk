import * as core from '../../core';
import {
  ApiServiceUnavailableErrorEncodedTag,
  apiServiceUnavailableErrorEncodedTag,
} from './ApiServiceUnavailableErrorEncodedTag';
import {
  ApiServiceUnavailableErrorEncodedError,
  apiServiceUnavailableErrorEncodedError,
  apiServiceUnavailableErrorEncodedErrorRequest,
  apiServiceUnavailableErrorEncodedErrorResponse,
} from './ApiServiceUnavailableErrorEncodedError';

export const apiServiceUnavailableErrorEncoded =
  core.cast.identity<ApiServiceUnavailableErrorEncoded>();

export interface ApiServiceUnavailableErrorEncoded {
  _tag: ApiServiceUnavailableErrorEncodedTag;
  error: ApiServiceUnavailableErrorEncodedError;
}

export const apiServiceUnavailableErrorEncodedResponse = core.cast.object(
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
          : apiServiceUnavailableErrorEncodedErrorResponse.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export const apiServiceUnavailableErrorEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      _tag: raw['_tag'],
      error:
        raw['error'] == null
          ? raw['error']
          : apiServiceUnavailableErrorEncodedErrorRequest.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export namespace ApiServiceUnavailableErrorEncoded {
  export type _Tag = ApiServiceUnavailableErrorEncodedTag;
  export const _Tag = ApiServiceUnavailableErrorEncodedTag;
  export interface Error_ {
    code: ApiServiceUnavailableErrorEncodedError['code'];
    hint?: ApiServiceUnavailableErrorEncodedError['hint'];
    message: ApiServiceUnavailableErrorEncodedError['message'];
    retryable: ApiServiceUnavailableErrorEncodedError['retryable'];
  }
}

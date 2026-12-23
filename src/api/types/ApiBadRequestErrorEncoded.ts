import * as core from '../../core';
import {
  ApiBadRequestErrorEncodedTag,
  apiBadRequestErrorEncodedTag,
} from './ApiBadRequestErrorEncodedTag';
import {
  ApiBadRequestErrorEncodedError,
  apiBadRequestErrorEncodedError,
  apiBadRequestErrorEncodedErrorRequest,
  apiBadRequestErrorEncodedErrorResponse,
} from './ApiBadRequestErrorEncodedError';

export const apiBadRequestErrorEncoded = core.cast.identity<ApiBadRequestErrorEncoded>();

export interface ApiBadRequestErrorEncoded {
  _tag: ApiBadRequestErrorEncodedTag;
  error: ApiBadRequestErrorEncodedError;
}

export const apiBadRequestErrorEncodedResponse = core.cast.object(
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
          : apiBadRequestErrorEncodedErrorResponse.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export const apiBadRequestErrorEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      _tag: raw['_tag'],
      error:
        raw['error'] == null
          ? raw['error']
          : apiBadRequestErrorEncodedErrorRequest.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export namespace ApiBadRequestErrorEncoded {
  export type _Tag = ApiBadRequestErrorEncodedTag;
  export const _Tag = ApiBadRequestErrorEncodedTag;
  export interface Error_ {
    code: ApiBadRequestErrorEncodedError['code'];
    hint?: ApiBadRequestErrorEncodedError['hint'];
    message: ApiBadRequestErrorEncodedError['message'];
    retryable: ApiBadRequestErrorEncodedError['retryable'];
  }
}

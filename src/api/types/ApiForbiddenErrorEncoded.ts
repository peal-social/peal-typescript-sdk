import * as core from '../../core';
import {
  ApiForbiddenErrorEncodedTag,
  apiForbiddenErrorEncodedTag,
} from './ApiForbiddenErrorEncodedTag';
import {
  ApiForbiddenErrorEncodedError,
  apiForbiddenErrorEncodedError,
  apiForbiddenErrorEncodedErrorRequest,
  apiForbiddenErrorEncodedErrorResponse,
} from './ApiForbiddenErrorEncodedError';

export const apiForbiddenErrorEncoded = core.cast.identity<ApiForbiddenErrorEncoded>();

export interface ApiForbiddenErrorEncoded {
  _tag: ApiForbiddenErrorEncodedTag;
  error: ApiForbiddenErrorEncodedError;
}

export const apiForbiddenErrorEncodedResponse = core.cast.object(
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
          : apiForbiddenErrorEncodedErrorResponse.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export const apiForbiddenErrorEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      _tag: raw['_tag'],
      error:
        raw['error'] == null
          ? raw['error']
          : apiForbiddenErrorEncodedErrorRequest.parse(raw['error']),
    };
  },
  ['_tag', 'error'],
);

export namespace ApiForbiddenErrorEncoded {
  export type _Tag = ApiForbiddenErrorEncodedTag;
  export const _Tag = ApiForbiddenErrorEncodedTag;
  export interface Error_ {
    code: ApiForbiddenErrorEncodedError['code'];
    hint?: ApiForbiddenErrorEncodedError['hint'];
    message: ApiForbiddenErrorEncodedError['message'];
    retryable: ApiForbiddenErrorEncodedError['retryable'];
  }
}

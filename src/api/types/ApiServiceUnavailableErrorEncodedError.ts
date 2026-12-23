import * as core from '../../core';
import { ApiErrorCode, apiErrorCode } from './ApiErrorCode';

export interface ApiServiceUnavailableErrorEncodedError {
  /** Canonical machine-readable Peal API error code. */
  code: ApiErrorCode;
  hint?: string;
  message: string;
  retryable: boolean;
}

/**
 * Cast schema for the ApiServiceUnavailableErrorEncodedError model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const apiServiceUnavailableErrorEncodedError =
  core.cast.identity<ApiServiceUnavailableErrorEncodedError>();

/**
 * Cast schema for mapping API responses to the ApiServiceUnavailableErrorEncodedError application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const apiServiceUnavailableErrorEncodedErrorResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['code', 'hint', 'message', 'retryable']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      code: raw['code'],
      hint: raw['hint'],
      message: raw['message'],
      retryable: raw['retryable'],
    };
  },
  ['code', 'message', 'retryable'],
);

/**
 * Cast schema for mapping the ApiServiceUnavailableErrorEncodedError application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const apiServiceUnavailableErrorEncodedErrorRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      code: raw['code'],
      hint: raw['hint'],
      message: raw['message'],
      retryable: raw['retryable'],
    };
  },
  ['code', 'message', 'retryable'],
);

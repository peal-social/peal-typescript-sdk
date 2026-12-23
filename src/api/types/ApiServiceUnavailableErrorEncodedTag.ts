import * as core from '../../core';

export const ApiServiceUnavailableErrorEncodedTag = {
  ApiServiceUnavailableError: 'ApiServiceUnavailableError',
} as const;

export type ApiServiceUnavailableErrorEncodedTag =
  (typeof ApiServiceUnavailableErrorEncodedTag)[keyof typeof ApiServiceUnavailableErrorEncodedTag];

export const apiServiceUnavailableErrorEncodedTag =
  core.cast.identity<ApiServiceUnavailableErrorEncodedTag>();

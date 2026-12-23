import * as core from '../../core';

export const ApiNotFoundErrorEncodedTag = {
  ApiNotFoundError: 'ApiNotFoundError',
} as const;

export type ApiNotFoundErrorEncodedTag =
  (typeof ApiNotFoundErrorEncodedTag)[keyof typeof ApiNotFoundErrorEncodedTag];

export const apiNotFoundErrorEncodedTag = core.cast.identity<ApiNotFoundErrorEncodedTag>();

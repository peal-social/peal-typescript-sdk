import * as core from '../../core';

export const ApiUnauthorizedErrorEncodedTag = {
  ApiUnauthorizedError: 'ApiUnauthorizedError',
} as const;

export type ApiUnauthorizedErrorEncodedTag =
  (typeof ApiUnauthorizedErrorEncodedTag)[keyof typeof ApiUnauthorizedErrorEncodedTag];

export const apiUnauthorizedErrorEncodedTag = core.cast.identity<ApiUnauthorizedErrorEncodedTag>();

import * as core from '../../core';

export const ApiConflictErrorEncodedTag = {
  ApiConflictError: 'ApiConflictError',
} as const;

export type ApiConflictErrorEncodedTag =
  (typeof ApiConflictErrorEncodedTag)[keyof typeof ApiConflictErrorEncodedTag];

export const apiConflictErrorEncodedTag = core.cast.identity<ApiConflictErrorEncodedTag>();

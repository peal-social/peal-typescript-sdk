import * as core from '../../core';

export const ApiForbiddenErrorEncodedTag = {
  ApiForbiddenError: 'ApiForbiddenError',
} as const;

export type ApiForbiddenErrorEncodedTag =
  (typeof ApiForbiddenErrorEncodedTag)[keyof typeof ApiForbiddenErrorEncodedTag];

export const apiForbiddenErrorEncodedTag = core.cast.identity<ApiForbiddenErrorEncodedTag>();

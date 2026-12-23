import * as core from '../../core';

export const ApiBadRequestErrorEncodedTag = {
  ApiBadRequestError: 'ApiBadRequestError',
} as const;

export type ApiBadRequestErrorEncodedTag =
  (typeof ApiBadRequestErrorEncodedTag)[keyof typeof ApiBadRequestErrorEncodedTag];

export const apiBadRequestErrorEncodedTag = core.cast.identity<ApiBadRequestErrorEncodedTag>();

import * as core from '../../core';

export const ForbiddenEncodedTag = {
  Forbidden: 'Forbidden',
} as const;

export type ForbiddenEncodedTag = (typeof ForbiddenEncodedTag)[keyof typeof ForbiddenEncodedTag];

export const forbiddenEncodedTag = core.cast.identity<ForbiddenEncodedTag>();

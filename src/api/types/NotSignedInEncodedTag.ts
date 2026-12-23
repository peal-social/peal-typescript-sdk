import * as core from '../../core';

export const NotSignedInEncodedTag = {
  NotSignedIn: 'NotSignedIn',
} as const;

export type NotSignedInEncodedTag =
  (typeof NotSignedInEncodedTag)[keyof typeof NotSignedInEncodedTag];

export const notSignedInEncodedTag = core.cast.identity<NotSignedInEncodedTag>();

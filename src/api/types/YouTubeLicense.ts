import * as core from '../../core';

export const YouTubeLicense = {
  Youtube: 'youtube',
  CreativeCommon: 'creativeCommon',
} as const;

export type YouTubeLicense = (typeof YouTubeLicense)[keyof typeof YouTubeLicense];

export const youTubeLicense = core.cast.identity<YouTubeLicense>();

import * as core from '../../core';

export const AdNetwork = {
  Meta: 'meta',
  Google: 'google',
  Tiktok: 'tiktok',
  X: 'x',
} as const;

export type AdNetwork = (typeof AdNetwork)[keyof typeof AdNetwork];

export const adNetwork = core.cast.identity<AdNetwork>();

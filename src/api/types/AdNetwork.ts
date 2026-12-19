import * as core from '../../core';

export const AdNetwork = {
  Meta: 'meta',
  Google: 'google',
} as const;

export type AdNetwork = (typeof AdNetwork)[keyof typeof AdNetwork];

export const adNetwork = core.cast.identity<AdNetwork>();

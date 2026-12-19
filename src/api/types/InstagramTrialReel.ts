import * as core from '../../core';

export const InstagramTrialReel = {
  Manual: 'manual',
  Performance: 'performance',
} as const;

export type InstagramTrialReel = (typeof InstagramTrialReel)[keyof typeof InstagramTrialReel];

export const instagramTrialReel = core.cast.identity<InstagramTrialReel>();

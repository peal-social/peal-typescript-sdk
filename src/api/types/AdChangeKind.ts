import * as core from '../../core';

export const AdChangeKind = {
  PauseCampaign: 'pauseCampaign',
  ResumeCampaign: 'resumeCampaign',
  UpdateBudget: 'updateBudget',
  CreatePausedCampaign: 'createPausedCampaign',
  BoostOrganicPost: 'boostOrganicPost',
  AddNegativeKeyword: 'addNegativeKeyword',
} as const;

export type AdChangeKind = (typeof AdChangeKind)[keyof typeof AdChangeKind];

export const adChangeKind = core.cast.identity<AdChangeKind>();

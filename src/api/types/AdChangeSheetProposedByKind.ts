import * as core from '../../core';

export const AdChangeSheetProposedByKind = {
  Member: 'member',
  Agent: 'agent',
} as const;

export type AdChangeSheetProposedByKind =
  (typeof AdChangeSheetProposedByKind)[keyof typeof AdChangeSheetProposedByKind];

export const adChangeSheetProposedByKind = core.cast.identity<AdChangeSheetProposedByKind>();

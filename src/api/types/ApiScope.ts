import * as core from '../../core';

export const ApiScope = {
  WorkspaceRead: 'workspace:read',
  WorkspaceWrite: 'workspace:write',
  WorkspacePublish: 'workspace:publish',
  AdsRead: 'ads:read',
  AdsPropose: 'ads:propose',
} as const;

export type ApiScope = (typeof ApiScope)[keyof typeof ApiScope];

export const apiScope = core.cast.identity<ApiScope>();

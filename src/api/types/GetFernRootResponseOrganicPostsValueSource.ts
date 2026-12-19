import * as core from '../../core';

export const GetFernRootResponseOrganicPostsValueSource = {
  Peal: 'peal',
  Native: 'native',
} as const;

export type GetFernRootResponseOrganicPostsValueSource =
  (typeof GetFernRootResponseOrganicPostsValueSource)[keyof typeof GetFernRootResponseOrganicPostsValueSource];

export const getFernRootResponseOrganicPostsValueSource =
  core.cast.identity<GetFernRootResponseOrganicPostsValueSource>();

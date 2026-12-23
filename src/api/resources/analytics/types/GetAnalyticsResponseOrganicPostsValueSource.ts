import * as core from '../../../../core';

export const GetAnalyticsResponseOrganicPostsValueSource = {
  Peal: 'peal',
  Native: 'native',
} as const;

export type GetAnalyticsResponseOrganicPostsValueSource =
  (typeof GetAnalyticsResponseOrganicPostsValueSource)[keyof typeof GetAnalyticsResponseOrganicPostsValueSource];

export const getAnalyticsResponseOrganicPostsValueSource =
  core.cast.identity<GetAnalyticsResponseOrganicPostsValueSource>();

import * as core from '../../core';

export const OrganicAccountMetricSnapshotScope = {
  Organic: 'organic',
} as const;

export type OrganicAccountMetricSnapshotScope =
  (typeof OrganicAccountMetricSnapshotScope)[keyof typeof OrganicAccountMetricSnapshotScope];

export const organicAccountMetricSnapshotScope =
  core.cast.identity<OrganicAccountMetricSnapshotScope>();

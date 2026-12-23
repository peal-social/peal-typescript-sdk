import * as core from '../../core';

export const OrganicPostMetricSnapshotScope = {
  Organic: 'organic',
} as const;

export type OrganicPostMetricSnapshotScope =
  (typeof OrganicPostMetricSnapshotScope)[keyof typeof OrganicPostMetricSnapshotScope];

export const organicPostMetricSnapshotScope = core.cast.identity<OrganicPostMetricSnapshotScope>();

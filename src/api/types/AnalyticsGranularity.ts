import * as core from '../../core';

export const AnalyticsGranularity = {
  Day: 'day',
  Lifetime: 'lifetime',
} as const;

export type AnalyticsGranularity = (typeof AnalyticsGranularity)[keyof typeof AnalyticsGranularity];

export const analyticsGranularity = core.cast.identity<AnalyticsGranularity>();

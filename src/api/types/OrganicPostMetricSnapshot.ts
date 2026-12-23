import * as core from '../../core';
import { AnalyticsGranularity, analyticsGranularity } from './AnalyticsGranularity';
import { SocialPlatform, socialPlatform } from './SocialPlatform';
import {
  OrganicPostMetricSnapshotScope,
  organicPostMetricSnapshotScope,
} from './OrganicPostMetricSnapshotScope';

/**
 * Strictly organic post metric snapshot; unavailable platform metrics are always `null`, never coerced to `0`.
 */
export interface OrganicPostMetricSnapshot {
  avgWatchTimeMs: number | null;
  clicks: number | null;
  comments: number | null;
  completionRate: number | null;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  connectionId: string;
  deltaSeq?: number;
  /** Time grain for a synced analytics snapshot (`day` or `lifetime`). */
  granularity: AnalyticsGranularity;
  impressions: number | null;
  isFinalized: boolean;
  likes: number | null;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  organizationId: string;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  platformPostId: string;
  postId: string | null;
  profileId: string | null;
  quotes: number | null;
  reach: number | null;
  saves: number | null;
  scope: OrganicPostMetricSnapshotScope;
  shares: number | null;
  snapshotDate: string;
  syncedAt: string;
  views: number | null;
  watchTimeMs: number | null;
}

export namespace OrganicPostMetricSnapshot {
  export type Scope = OrganicPostMetricSnapshotScope;
  export const Scope = OrganicPostMetricSnapshotScope;
}

/**
 * Cast schema for the OrganicPostMetricSnapshot model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const organicPostMetricSnapshot = core.cast.identity<OrganicPostMetricSnapshot>();

/**
 * Cast schema for mapping API responses to the OrganicPostMetricSnapshot application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const organicPostMetricSnapshotResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'avgWatchTimeMs',
      'clicks',
      'comments',
      'completionRate',
      'connectionId',
      'deltaSeq',
      'granularity',
      'impressions',
      'isFinalized',
      'likes',
      'organizationId',
      'platform',
      'platformPostId',
      'postId',
      'profileId',
      'quotes',
      'reach',
      'saves',
      'scope',
      'shares',
      'snapshotDate',
      'syncedAt',
      'views',
      'watchTimeMs',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      avgWatchTimeMs: raw['avgWatchTimeMs'],
      clicks: raw['clicks'],
      comments: raw['comments'],
      completionRate: raw['completionRate'],
      connectionId: raw['connectionId'],
      deltaSeq: raw['deltaSeq'],
      granularity: raw['granularity'],
      impressions: raw['impressions'],
      isFinalized: raw['isFinalized'],
      likes: raw['likes'],
      organizationId: raw['organizationId'],
      platform: raw['platform'],
      platformPostId: raw['platformPostId'],
      postId: raw['postId'],
      profileId: raw['profileId'],
      quotes: raw['quotes'],
      reach: raw['reach'],
      saves: raw['saves'],
      scope: raw['scope'],
      shares: raw['shares'],
      snapshotDate: raw['snapshotDate'],
      syncedAt: raw['syncedAt'],
      views: raw['views'],
      watchTimeMs: raw['watchTimeMs'],
    };
  },
  [
    'avgWatchTimeMs',
    'clicks',
    'comments',
    'completionRate',
    'connectionId',
    'granularity',
    'impressions',
    'isFinalized',
    'likes',
    'organizationId',
    'platform',
    'platformPostId',
    'postId',
    'profileId',
    'quotes',
    'reach',
    'saves',
    'scope',
    'shares',
    'snapshotDate',
    'syncedAt',
    'views',
    'watchTimeMs',
  ],
);

/**
 * Cast schema for mapping the OrganicPostMetricSnapshot application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const organicPostMetricSnapshotRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      avgWatchTimeMs: raw['avgWatchTimeMs'],
      clicks: raw['clicks'],
      comments: raw['comments'],
      completionRate: raw['completionRate'],
      connectionId: raw['connectionId'],
      deltaSeq: raw['deltaSeq'],
      granularity: raw['granularity'],
      impressions: raw['impressions'],
      isFinalized: raw['isFinalized'],
      likes: raw['likes'],
      organizationId: raw['organizationId'],
      platform: raw['platform'],
      platformPostId: raw['platformPostId'],
      postId: raw['postId'],
      profileId: raw['profileId'],
      quotes: raw['quotes'],
      reach: raw['reach'],
      saves: raw['saves'],
      scope: raw['scope'],
      shares: raw['shares'],
      snapshotDate: raw['snapshotDate'],
      syncedAt: raw['syncedAt'],
      views: raw['views'],
      watchTimeMs: raw['watchTimeMs'],
    };
  },
  [
    'avgWatchTimeMs',
    'clicks',
    'comments',
    'completionRate',
    'connectionId',
    'granularity',
    'impressions',
    'isFinalized',
    'likes',
    'organizationId',
    'platform',
    'platformPostId',
    'postId',
    'profileId',
    'quotes',
    'reach',
    'saves',
    'scope',
    'shares',
    'snapshotDate',
    'syncedAt',
    'views',
    'watchTimeMs',
  ],
);

import * as core from '../../core';
import { SocialPlatform, socialPlatform } from './SocialPlatform';
import {
  OrganicAccountMetricSnapshotScope,
  organicAccountMetricSnapshotScope,
} from './OrganicAccountMetricSnapshotScope';

/**
 * Strictly organic account-level metric snapshot; unavailable platform metrics are always `null`.
 */
export interface OrganicAccountMetricSnapshot {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  connectionId: string;
  deltaSeq?: number;
  followersCount: number | null;
  followersDelta: number | null;
  impressions: number | null;
  isFinalized: boolean;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  organizationId: string;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  profileId: string | null;
  profileViews: number | null;
  reach: number | null;
  scope: OrganicAccountMetricSnapshotScope;
  snapshotDate: string;
  syncedAt: string;
  views: number | null;
  websiteClicks: number | null;
}

export namespace OrganicAccountMetricSnapshot {
  export type Scope = OrganicAccountMetricSnapshotScope;
  export const Scope = OrganicAccountMetricSnapshotScope;
}

/**
 * Cast schema for the OrganicAccountMetricSnapshot model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const organicAccountMetricSnapshot = core.cast.identity<OrganicAccountMetricSnapshot>();

/**
 * Cast schema for mapping API responses to the OrganicAccountMetricSnapshot application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const organicAccountMetricSnapshotResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'connectionId',
      'deltaSeq',
      'followersCount',
      'followersDelta',
      'impressions',
      'isFinalized',
      'organizationId',
      'platform',
      'profileId',
      'profileViews',
      'reach',
      'scope',
      'snapshotDate',
      'syncedAt',
      'views',
      'websiteClicks',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      connectionId: raw['connectionId'],
      deltaSeq: raw['deltaSeq'],
      followersCount: raw['followersCount'],
      followersDelta: raw['followersDelta'],
      impressions: raw['impressions'],
      isFinalized: raw['isFinalized'],
      organizationId: raw['organizationId'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      profileViews: raw['profileViews'],
      reach: raw['reach'],
      scope: raw['scope'],
      snapshotDate: raw['snapshotDate'],
      syncedAt: raw['syncedAt'],
      views: raw['views'],
      websiteClicks: raw['websiteClicks'],
    };
  },
  [
    'connectionId',
    'followersCount',
    'followersDelta',
    'impressions',
    'isFinalized',
    'organizationId',
    'platform',
    'profileId',
    'profileViews',
    'reach',
    'scope',
    'snapshotDate',
    'syncedAt',
    'views',
    'websiteClicks',
  ],
);

/**
 * Cast schema for mapping the OrganicAccountMetricSnapshot application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const organicAccountMetricSnapshotRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      connectionId: raw['connectionId'],
      deltaSeq: raw['deltaSeq'],
      followersCount: raw['followersCount'],
      followersDelta: raw['followersDelta'],
      impressions: raw['impressions'],
      isFinalized: raw['isFinalized'],
      organizationId: raw['organizationId'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      profileViews: raw['profileViews'],
      reach: raw['reach'],
      scope: raw['scope'],
      snapshotDate: raw['snapshotDate'],
      syncedAt: raw['syncedAt'],
      views: raw['views'],
      websiteClicks: raw['websiteClicks'],
    };
  },
  [
    'connectionId',
    'followersCount',
    'followersDelta',
    'impressions',
    'isFinalized',
    'organizationId',
    'platform',
    'profileId',
    'profileViews',
    'reach',
    'scope',
    'snapshotDate',
    'syncedAt',
    'views',
    'websiteClicks',
  ],
);

import * as core from '../../../../core';
import { SocialPlatform, socialPlatform } from '../../../types/SocialPlatform';
import {
  GetAnalyticsResponseOrganicPostsValueSource,
  getAnalyticsResponseOrganicPostsValueSource,
} from './GetAnalyticsResponseOrganicPostsValueSource';

export interface GetAnalyticsResponseOrganicPostsValue {
  comments: number;
  impressions: number;
  likes: number;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  postId: string | null;
  saves: number;
  shares: number;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  socialAccountId?: string;
  source: GetAnalyticsResponseOrganicPostsValueSource;
  syncedAt?: string;
  views: number;
}

export namespace GetAnalyticsResponseOrganicPostsValue {
  export type Source = GetAnalyticsResponseOrganicPostsValueSource;
  export const Source = GetAnalyticsResponseOrganicPostsValueSource;
}

/**
 * Cast schema for the GetAnalyticsResponseOrganicPostsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getAnalyticsResponseOrganicPostsValue =
  core.cast.identity<GetAnalyticsResponseOrganicPostsValue>();

/**
 * Cast schema for mapping API responses to the GetAnalyticsResponseOrganicPostsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getAnalyticsResponseOrganicPostsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'comments',
      'impressions',
      'likes',
      'platform',
      'postId',
      'saves',
      'shares',
      'socialAccountId',
      'source',
      'syncedAt',
      'views',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      comments: raw['comments'],
      impressions: raw['impressions'],
      likes: raw['likes'],
      platform: raw['platform'],
      postId: raw['postId'],
      saves: raw['saves'],
      shares: raw['shares'],
      socialAccountId: raw['socialAccountId'],
      source: raw['source'],
      syncedAt: raw['syncedAt'],
      views: raw['views'],
    };
  },
  ['comments', 'impressions', 'likes', 'platform', 'postId', 'saves', 'shares', 'source', 'views'],
);

/**
 * Cast schema for mapping the GetAnalyticsResponseOrganicPostsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getAnalyticsResponseOrganicPostsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      comments: raw['comments'],
      impressions: raw['impressions'],
      likes: raw['likes'],
      platform: raw['platform'],
      postId: raw['postId'],
      saves: raw['saves'],
      shares: raw['shares'],
      socialAccountId: raw['socialAccountId'],
      source: raw['source'],
      syncedAt: raw['syncedAt'],
      views: raw['views'],
    };
  },
  ['comments', 'impressions', 'likes', 'platform', 'postId', 'saves', 'shares', 'source', 'views'],
);

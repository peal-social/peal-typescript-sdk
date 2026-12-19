import * as core from '../../core';
import { SocialPlatform, socialPlatform } from './SocialPlatform';
import {
  GetFernRootResponseOrganicPostsValueSource,
  getFernRootResponseOrganicPostsValueSource,
} from './GetFernRootResponseOrganicPostsValueSource';

export interface GetFernRootResponseOrganicPostsValue {
  comments: number;
  impressions: number;
  likes: number;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  postId: string | null;
  saves: number;
  shares: number;
  source: GetFernRootResponseOrganicPostsValueSource;
  views: number;
}

export namespace GetFernRootResponseOrganicPostsValue {
  export type Source = GetFernRootResponseOrganicPostsValueSource;
  export const Source = GetFernRootResponseOrganicPostsValueSource;
}

/**
 * Cast schema for the GetFernRootResponseOrganicPostsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponseOrganicPostsValue =
  core.cast.identity<GetFernRootResponseOrganicPostsValue>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponseOrganicPostsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponseOrganicPostsValueResponse = core.cast.object(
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
      'source',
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
      source: raw['source'],
      views: raw['views'],
    };
  },
  ['comments', 'impressions', 'likes', 'platform', 'postId', 'saves', 'shares', 'source', 'views'],
);

/**
 * Cast schema for mapping the GetFernRootResponseOrganicPostsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponseOrganicPostsValueRequest = core.cast.object(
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
      source: raw['source'],
      views: raw['views'],
    };
  },
  ['comments', 'impressions', 'likes', 'platform', 'postId', 'saves', 'shares', 'source', 'views'],
);

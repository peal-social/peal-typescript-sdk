import * as core from '../../core';
import { YouTubeLicense, youTubeLicense } from './YouTubeLicense';
import { YouTubePrivacy, youTubePrivacy } from './YouTubePrivacy';

/**
 * YouTube video and Shorts publishing options.
 */
export interface YouTubeOptions {
  categoryId?: string;
  containsSyntheticMedia?: boolean;
  defaultLanguage?: string;
  embeddable?: boolean;
  /** YouTube video licence (`youtube` or `creativeCommon`). */
  license?: YouTubeLicense;
  madeForKids?: boolean;
  notifySubscribers?: boolean;
  /** Target platform: `youtube`. */
  platform?: unknown;
  /** YouTube video visibility (`public`, `unlisted`, or `private`). */
  privacy?: YouTubePrivacy;
  publicStatsViewable?: boolean;
  recordingDate?: string;
  tags?: string[];
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  thumbnailMediaId?: string;
  title?: string;
}

/**
 * Cast schema for the YouTubeOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const youTubeOptions = core.cast.identity<YouTubeOptions>();

/**
 * Cast schema for mapping API responses to the YouTubeOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const youTubeOptionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'categoryId',
    'containsSyntheticMedia',
    'defaultLanguage',
    'embeddable',
    'license',
    'madeForKids',
    'notifySubscribers',
    'platform',
    'privacy',
    'publicStatsViewable',
    'recordingDate',
    'tags',
    'thumbnailMediaId',
    'title',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    categoryId: raw['categoryId'],
    containsSyntheticMedia: raw['containsSyntheticMedia'],
    defaultLanguage: raw['defaultLanguage'],
    embeddable: raw['embeddable'],
    license: raw['license'],
    madeForKids: raw['madeForKids'],
    notifySubscribers: raw['notifySubscribers'],
    platform: raw['platform'],
    privacy: raw['privacy'],
    publicStatsViewable: raw['publicStatsViewable'],
    recordingDate: raw['recordingDate'],
    tags: raw['tags'],
    thumbnailMediaId: raw['thumbnailMediaId'],
    title: raw['title'],
  };
}, []);

/**
 * Cast schema for mapping the YouTubeOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const youTubeOptionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    categoryId: raw['categoryId'],
    containsSyntheticMedia: raw['containsSyntheticMedia'],
    defaultLanguage: raw['defaultLanguage'],
    embeddable: raw['embeddable'],
    license: raw['license'],
    madeForKids: raw['madeForKids'],
    notifySubscribers: raw['notifySubscribers'],
    platform: raw['platform'],
    privacy: raw['privacy'],
    publicStatsViewable: raw['publicStatsViewable'],
    recordingDate: raw['recordingDate'],
    tags: raw['tags'],
    thumbnailMediaId: raw['thumbnailMediaId'],
    title: raw['title'],
  };
}, []);

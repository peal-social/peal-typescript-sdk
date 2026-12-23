import * as core from '../../core';
import { InstagramFormat, instagramFormat } from './InstagramFormat';
import { InstagramTrialReel, instagramTrialReel } from './InstagramTrialReel';

/**
 * Instagram feed, carousel, Reels, and Stories publishing options.
 */
export interface InstagramOptions {
  audioName?: string;
  collaborators?: string[];
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  coverMediaId?: string;
  /** Instagram post format: `feed` (image, carousel, or Reel) or `story` (photo/video). */
  format?: InstagramFormat;
  /** Target platform: `instagram`. */
  platform?: unknown;
  shareToFeed?: boolean;
  thumbOffsetMs?: number;
  /** How an Instagram trial reel graduates to followers. */
  trialReel?: InstagramTrialReel;
}

/**
 * Cast schema for the InstagramOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const instagramOptions = core.cast.identity<InstagramOptions>();

/**
 * Cast schema for mapping API responses to the InstagramOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const instagramOptionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'audioName',
    'collaborators',
    'coverMediaId',
    'format',
    'platform',
    'shareToFeed',
    'thumbOffsetMs',
    'trialReel',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    audioName: raw['audioName'],
    collaborators: raw['collaborators'],
    coverMediaId: raw['coverMediaId'],
    format: raw['format'],
    platform: raw['platform'],
    shareToFeed: raw['shareToFeed'],
    thumbOffsetMs: raw['thumbOffsetMs'],
    trialReel: raw['trialReel'],
  };
}, []);

/**
 * Cast schema for mapping the InstagramOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const instagramOptionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    audioName: raw['audioName'],
    collaborators: raw['collaborators'],
    coverMediaId: raw['coverMediaId'],
    format: raw['format'],
    platform: raw['platform'],
    shareToFeed: raw['shareToFeed'],
    thumbOffsetMs: raw['thumbOffsetMs'],
    trialReel: raw['trialReel'],
  };
}, []);

import * as core from '../../core';
import { FacebookFormat, facebookFormat } from './FacebookFormat';

/**
 * Facebook Page feed, story, and reel publishing options.
 */
export interface FacebookOptions {
  /** Facebook Page post format: `feed`, `story`, or `reel`. */
  format?: FacebookFormat;
  /** Target platform: `facebook`. */
  platform?: unknown;
  videoTitle?: string;
}

/**
 * Cast schema for the FacebookOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const facebookOptions = core.cast.identity<FacebookOptions>();

/**
 * Cast schema for mapping API responses to the FacebookOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const facebookOptionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['format', 'platform', 'videoTitle']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    format: raw['format'],
    platform: raw['platform'],
    videoTitle: raw['videoTitle'],
  };
}, []);

/**
 * Cast schema for mapping the FacebookOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const facebookOptionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { format: raw['format'], platform: raw['platform'], videoTitle: raw['videoTitle'] };
}, []);

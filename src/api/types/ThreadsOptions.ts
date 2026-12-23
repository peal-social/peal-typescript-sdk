import * as core from '../../core';
import { ThreadsReplyControl, threadsReplyControl } from './ThreadsReplyControl';

/**
 * Threads publishing options.
 */
export interface ThreadsOptions {
  isGhostPost?: boolean;
  isSpoilerMedia?: boolean;
  linkAttachment?: string;
  locationId?: string;
  /** Target platform: `threads`. */
  platform?: unknown;
  /** Who may reply to a Threads post. */
  replyControl?: ThreadsReplyControl;
  topicTag?: string;
}

/**
 * Cast schema for the ThreadsOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const threadsOptions = core.cast.identity<ThreadsOptions>();

/**
 * Cast schema for mapping API responses to the ThreadsOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const threadsOptionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'isGhostPost',
    'isSpoilerMedia',
    'linkAttachment',
    'locationId',
    'platform',
    'replyControl',
    'topicTag',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    isGhostPost: raw['isGhostPost'],
    isSpoilerMedia: raw['isSpoilerMedia'],
    linkAttachment: raw['linkAttachment'],
    locationId: raw['locationId'],
    platform: raw['platform'],
    replyControl: raw['replyControl'],
    topicTag: raw['topicTag'],
  };
}, []);

/**
 * Cast schema for mapping the ThreadsOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const threadsOptionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    isGhostPost: raw['isGhostPost'],
    isSpoilerMedia: raw['isSpoilerMedia'],
    linkAttachment: raw['linkAttachment'],
    locationId: raw['locationId'],
    platform: raw['platform'],
    replyControl: raw['replyControl'],
    topicTag: raw['topicTag'],
  };
}, []);

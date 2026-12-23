import * as core from '../../core';
import { BlueskyContentLabel, blueskyContentLabel } from './BlueskyContentLabel';
import { BlueskyReplies, blueskyReplies } from './BlueskyReplies';

/**
 * Bluesky publishing options (threads, images, preserved link cards, reply gates).
 */
export interface BlueskyOptions {
  /** Self-applied content label for Bluesky media. */
  contentLabel?: BlueskyContentLabel;
  disableQuotes?: boolean;
  languages?: string[];
  /** Target platform: `bluesky`. */
  platform?: unknown;
  /** Who may reply to a Bluesky thread. */
  replies?: BlueskyReplies;
  replyFollowers?: boolean;
  replyFollowing?: boolean;
  replyMentioned?: boolean;
}

/**
 * Cast schema for the BlueskyOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const blueskyOptions = core.cast.identity<BlueskyOptions>();

/**
 * Cast schema for mapping API responses to the BlueskyOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const blueskyOptionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'contentLabel',
    'disableQuotes',
    'languages',
    'platform',
    'replies',
    'replyFollowers',
    'replyFollowing',
    'replyMentioned',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    contentLabel: raw['contentLabel'],
    disableQuotes: raw['disableQuotes'],
    languages: raw['languages'],
    platform: raw['platform'],
    replies: raw['replies'],
    replyFollowers: raw['replyFollowers'],
    replyFollowing: raw['replyFollowing'],
    replyMentioned: raw['replyMentioned'],
  };
}, []);

/**
 * Cast schema for mapping the BlueskyOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const blueskyOptionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    contentLabel: raw['contentLabel'],
    disableQuotes: raw['disableQuotes'],
    languages: raw['languages'],
    platform: raw['platform'],
    replies: raw['replies'],
    replyFollowers: raw['replyFollowers'],
    replyFollowing: raw['replyFollowing'],
    replyMentioned: raw['replyMentioned'],
  };
}, []);

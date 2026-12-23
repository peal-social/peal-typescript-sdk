import * as core from '../../core';
import { XReplySettings, xReplySettings } from './XReplySettings';

/**
 * X publishing options (threads, self-replies, reply controls, disclosures).
 */
export interface XOptions {
  communityId?: string;
  madeWithAi?: boolean;
  paidPartnership?: boolean;
  /** Target platform: `x`. */
  platform?: unknown;
  /** Who may reply to an X post besides its author. */
  replySettings?: XReplySettings;
  shareWithFollowers?: boolean;
}

/**
 * Cast schema for the XOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const xOptions = core.cast.identity<XOptions>();

/**
 * Cast schema for mapping API responses to the XOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const xOptionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'communityId',
    'madeWithAi',
    'paidPartnership',
    'platform',
    'replySettings',
    'shareWithFollowers',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    communityId: raw['communityId'],
    madeWithAi: raw['madeWithAi'],
    paidPartnership: raw['paidPartnership'],
    platform: raw['platform'],
    replySettings: raw['replySettings'],
    shareWithFollowers: raw['shareWithFollowers'],
  };
}, []);

/**
 * Cast schema for mapping the XOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const xOptionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    communityId: raw['communityId'],
    madeWithAi: raw['madeWithAi'],
    paidPartnership: raw['paidPartnership'],
    platform: raw['platform'],
    replySettings: raw['replySettings'],
    shareWithFollowers: raw['shareWithFollowers'],
  };
}, []);

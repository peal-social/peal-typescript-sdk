import * as core from '../../core';
import {
  LinkedInMention,
  linkedInMention,
  linkedInMentionRequest,
  linkedInMentionResponse,
} from './LinkedInMention';
import { LinkedInVisibility, linkedInVisibility } from './LinkedInVisibility';

/**
 * LinkedIn personal profile and company page publishing options.
 */
export interface LinkedInOptions {
  disableReshare?: boolean;
  documentTitle?: string;
  linkDescription?: string;
  linkTitle?: string;
  linkUrl?: string;
  mentions?: LinkedInMention[];
  /** Target platform: `linkedin`. */
  platform?: unknown;
  /** LinkedIn post visibility. */
  visibility?: LinkedInVisibility;
}

/**
 * Cast schema for the LinkedInOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const linkedInOptions = core.cast.identity<LinkedInOptions>();

/**
 * Cast schema for mapping API responses to the LinkedInOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const linkedInOptionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'disableReshare',
    'documentTitle',
    'linkDescription',
    'linkTitle',
    'linkUrl',
    'mentions',
    'platform',
    'visibility',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    disableReshare: raw['disableReshare'],
    documentTitle: raw['documentTitle'],
    linkDescription: raw['linkDescription'],
    linkTitle: raw['linkTitle'],
    linkUrl: raw['linkUrl'],
    mentions: Array.isArray(raw['mentions'])
      ? (raw['mentions'] as any[]).map((v: any) =>
          v == null ? v : linkedInMentionResponse.parse(v),
        )
      : (raw['mentions'] as any),
    platform: raw['platform'],
    visibility: raw['visibility'],
  };
}, []);

/**
 * Cast schema for mapping the LinkedInOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const linkedInOptionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    disableReshare: raw['disableReshare'],
    documentTitle: raw['documentTitle'],
    linkDescription: raw['linkDescription'],
    linkTitle: raw['linkTitle'],
    linkUrl: raw['linkUrl'],
    mentions: Array.isArray(raw['mentions'])
      ? (raw['mentions'] as any[]).map((v: any) =>
          v == null ? v : linkedInMentionRequest.parse(v),
        )
      : (raw['mentions'] as any),
    platform: raw['platform'],
    visibility: raw['visibility'],
  };
}, []);

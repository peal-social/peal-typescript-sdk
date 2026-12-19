import * as core from '../../core';

/**
 * A LinkedIn organization page mentioned inside a post.
 */
export interface LinkedInMention {
  name: string;
  urn: string;
}

/**
 * Cast schema for the LinkedInMention model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const linkedInMention = core.cast.identity<LinkedInMention>();

/**
 * Cast schema for mapping API responses to the LinkedInMention application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const linkedInMentionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['name', 'urn']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, name: raw['name'], urn: raw['urn'] };
  },
  ['name', 'urn'],
);

/**
 * Cast schema for mapping the LinkedInMention application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const linkedInMentionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { name: raw['name'], urn: raw['urn'] };
  },
  ['name', 'urn'],
);

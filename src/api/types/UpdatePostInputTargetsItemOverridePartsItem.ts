import * as core from '../../core';

export interface UpdatePostInputTargetsItemOverridePartsItem {
  altTextByMediaId?: Record<string, string>;
  mediaIds: string[];
  text: string;
}

/**
 * Cast schema for the UpdatePostInputTargetsItemOverridePartsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const updatePostInputTargetsItemOverridePartsItem =
  core.cast.identity<UpdatePostInputTargetsItemOverridePartsItem>();

/**
 * Cast schema for mapping API responses to the UpdatePostInputTargetsItemOverridePartsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const updatePostInputTargetsItemOverridePartsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['altTextByMediaId', 'mediaIds', 'text']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      altTextByMediaId: raw['altTextByMediaId'],
      mediaIds: raw['mediaIds'],
      text: raw['text'],
    };
  },
  ['mediaIds', 'text'],
);

/**
 * Cast schema for mapping the UpdatePostInputTargetsItemOverridePartsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const updatePostInputTargetsItemOverridePartsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      altTextByMediaId: raw['altTextByMediaId'],
      mediaIds: raw['mediaIds'],
      text: raw['text'],
    };
  },
  ['mediaIds', 'text'],
);

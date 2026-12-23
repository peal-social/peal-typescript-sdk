import * as core from '../../core';

export interface CreatePostInputPartsItem {
  altTextByMediaId?: Record<string, string>;
  mediaIds: string[];
  text: string;
}

/**
 * Cast schema for the CreatePostInputPartsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createPostInputPartsItem = core.cast.identity<CreatePostInputPartsItem>();

/**
 * Cast schema for mapping API responses to the CreatePostInputPartsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createPostInputPartsItemResponse = core.cast.object(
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
 * Cast schema for mapping the CreatePostInputPartsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createPostInputPartsItemRequest = core.cast.object(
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

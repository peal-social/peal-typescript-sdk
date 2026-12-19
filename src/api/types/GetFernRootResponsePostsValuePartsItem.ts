import * as core from '../../core';

export interface GetFernRootResponsePostsValuePartsItem {
  mediaIds: string[];
  text: string;
}

/**
 * Cast schema for the GetFernRootResponsePostsValuePartsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponsePostsValuePartsItem =
  core.cast.identity<GetFernRootResponsePostsValuePartsItem>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponsePostsValuePartsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponsePostsValuePartsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['mediaIds', 'text']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, mediaIds: raw['mediaIds'], text: raw['text'] };
  },
  ['mediaIds', 'text'],
);

/**
 * Cast schema for mapping the GetFernRootResponsePostsValuePartsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponsePostsValuePartsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { mediaIds: raw['mediaIds'], text: raw['text'] };
  },
  ['mediaIds', 'text'],
);

import * as core from '../../../../core';
import {
  GetPostsResponsePostsValue,
  getPostsResponsePostsValue,
  getPostsResponsePostsValueRequest,
  getPostsResponsePostsValueResponse,
} from './GetPostsResponsePostsValue';

export interface GetPostsResponse {
  posts: Record<string, GetPostsResponsePostsValue>;
}

/**
 * Cast schema for the GetPostsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getPostsResponse = core.cast.identity<GetPostsResponse>();

/**
 * Cast schema for mapping API responses to the GetPostsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getPostsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['posts']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      posts:
        raw['posts'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['posts'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getPostsResponsePostsValueResponse.parse(v),
              ]),
            )
          : (raw['posts'] as any),
    };
  },
  ['posts'],
);

/**
 * Cast schema for mapping the GetPostsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getPostsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      posts:
        raw['posts'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['posts'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getPostsResponsePostsValueRequest.parse(v),
              ]),
            )
          : (raw['posts'] as any),
    };
  },
  ['posts'],
);

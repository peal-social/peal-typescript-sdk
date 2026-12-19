import * as core from '../../core';
import {
  GetFernRootResponsePostsValue,
  getFernRootResponsePostsValue,
  getFernRootResponsePostsValueRequest,
  getFernRootResponsePostsValueResponse,
} from './GetFernRootResponsePostsValue';

export interface GetFernRootResponse3 {
  posts: Record<string, GetFernRootResponsePostsValue>;
}

/**
 * Cast schema for the GetFernRootResponse3 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponse3 = core.cast.identity<GetFernRootResponse3>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponse3 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponse3Response = core.cast.object(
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
                v == null ? v : getFernRootResponsePostsValueResponse.parse(v),
              ]),
            )
          : (raw['posts'] as any),
    };
  },
  ['posts'],
);

/**
 * Cast schema for mapping the GetFernRootResponse3 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponse3Request = core.cast.object(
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
                v == null ? v : getFernRootResponsePostsValueRequest.parse(v),
              ]),
            )
          : (raw['posts'] as any),
    };
  },
  ['posts'],
);

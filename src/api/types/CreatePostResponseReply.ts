import * as core from '../../core';

export interface CreatePostResponseReply {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  postId: string;
}

/**
 * Cast schema for the CreatePostResponseReply model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createPostResponseReply = core.cast.identity<CreatePostResponseReply>();

/**
 * Cast schema for mapping API responses to the CreatePostResponseReply application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createPostResponseReplyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['postId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, postId: raw['postId'] };
  },
  ['postId'],
);

/**
 * Cast schema for mapping the CreatePostResponseReply application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createPostResponseReplyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { postId: raw['postId'] };
  },
  ['postId'],
);

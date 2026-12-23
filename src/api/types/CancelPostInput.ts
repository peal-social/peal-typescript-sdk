import * as core from '../../core';

export interface CancelPostInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  postId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the CancelPostInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const cancelPostInput = core.cast.identity<CancelPostInput>();

/**
 * Cast schema for mapping API responses to the CancelPostInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const cancelPostInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['postId', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, postId: raw['postId'], workspaceId: raw['workspaceId'] };
  },
  ['postId', 'workspaceId'],
);

/**
 * Cast schema for mapping the CancelPostInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const cancelPostInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { postId: raw['postId'], workspaceId: raw['workspaceId'] };
  },
  ['postId', 'workspaceId'],
);

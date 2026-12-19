import * as core from '../../core';

export interface RemoveMemberInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  userId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the RemoveMemberInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const removeMemberInput = core.cast.identity<RemoveMemberInput>();

/**
 * Cast schema for mapping API responses to the RemoveMemberInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const removeMemberInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['userId', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, userId: raw['userId'], workspaceId: raw['workspaceId'] };
  },
  ['userId', 'workspaceId'],
);

/**
 * Cast schema for mapping the RemoveMemberInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const removeMemberInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { userId: raw['userId'], workspaceId: raw['workspaceId'] };
  },
  ['userId', 'workspaceId'],
);

import * as core from '../../core';
import { WorkspaceRole, workspaceRole } from './WorkspaceRole';

export interface ChangeMemberRoleInput {
  /** A workspace member's role: owner, editor, or approver. */
  role: WorkspaceRole;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  userId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the ChangeMemberRoleInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const changeMemberRoleInput = core.cast.identity<ChangeMemberRoleInput>();

/**
 * Cast schema for mapping API responses to the ChangeMemberRoleInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const changeMemberRoleInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['role', 'userId', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      role: raw['role'],
      userId: raw['userId'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['role', 'userId', 'workspaceId'],
);

/**
 * Cast schema for mapping the ChangeMemberRoleInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const changeMemberRoleInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { role: raw['role'], userId: raw['userId'], workspaceId: raw['workspaceId'] };
  },
  ['role', 'userId', 'workspaceId'],
);

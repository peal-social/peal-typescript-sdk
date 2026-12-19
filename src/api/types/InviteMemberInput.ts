import * as core from '../../core';
import { WorkspaceRole, workspaceRole } from './WorkspaceRole';

export interface InviteMemberInput {
  email: string;
  invitationId: string;
  /** A workspace member's role: owner, editor, or approver. */
  role: WorkspaceRole;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the InviteMemberInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const inviteMemberInput = core.cast.identity<InviteMemberInput>();

/**
 * Cast schema for mapping API responses to the InviteMemberInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const inviteMemberInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['email', 'invitationId', 'role', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      email: raw['email'],
      invitationId: raw['invitationId'],
      role: raw['role'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['email', 'invitationId', 'role', 'workspaceId'],
);

/**
 * Cast schema for mapping the InviteMemberInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const inviteMemberInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      email: raw['email'],
      invitationId: raw['invitationId'],
      role: raw['role'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['email', 'invitationId', 'role', 'workspaceId'],
);

import * as core from '../../../../core';
import { WorkspaceRole, workspaceRole } from '../../../types/WorkspaceRole';

export interface GetMembersWorkspacesResponseInvitationsValue {
  email: string;
  /** A workspace member's role: owner, editor, or approver. */
  role: WorkspaceRole;
}

/**
 * Cast schema for the GetMembersWorkspacesResponseInvitationsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getMembersWorkspacesResponseInvitationsValue =
  core.cast.identity<GetMembersWorkspacesResponseInvitationsValue>();

/**
 * Cast schema for mapping API responses to the GetMembersWorkspacesResponseInvitationsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getMembersWorkspacesResponseInvitationsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['email', 'role']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, email: raw['email'], role: raw['role'] };
  },
  ['email', 'role'],
);

/**
 * Cast schema for mapping the GetMembersWorkspacesResponseInvitationsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getMembersWorkspacesResponseInvitationsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { email: raw['email'], role: raw['role'] };
  },
  ['email', 'role'],
);

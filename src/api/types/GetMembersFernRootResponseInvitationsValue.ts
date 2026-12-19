import * as core from '../../core';
import { WorkspaceRole, workspaceRole } from './WorkspaceRole';

export interface GetMembersFernRootResponseInvitationsValue {
  email: string;
  /** A workspace member's role: owner, editor, or approver. */
  role: WorkspaceRole;
}

/**
 * Cast schema for the GetMembersFernRootResponseInvitationsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getMembersFernRootResponseInvitationsValue =
  core.cast.identity<GetMembersFernRootResponseInvitationsValue>();

/**
 * Cast schema for mapping API responses to the GetMembersFernRootResponseInvitationsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getMembersFernRootResponseInvitationsValueResponse = core.cast.object(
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
 * Cast schema for mapping the GetMembersFernRootResponseInvitationsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getMembersFernRootResponseInvitationsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { email: raw['email'], role: raw['role'] };
  },
  ['email', 'role'],
);

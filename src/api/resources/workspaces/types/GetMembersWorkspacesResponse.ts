import * as core from '../../../../core';
import {
  GetMembersWorkspacesResponseInvitationsValue,
  getMembersWorkspacesResponseInvitationsValue,
  getMembersWorkspacesResponseInvitationsValueRequest,
  getMembersWorkspacesResponseInvitationsValueResponse,
} from './GetMembersWorkspacesResponseInvitationsValue';
import { WorkspaceRole, workspaceRole } from '../../../types/WorkspaceRole';

export interface GetMembersWorkspacesResponse {
  erased: boolean;
  invitations: Record<string, GetMembersWorkspacesResponseInvitationsValue>;
  members: Record<string, WorkspaceRole>;
  name: string | null;
  slug: string | null;
  timeZone: string | null;
}

/**
 * Cast schema for the GetMembersWorkspacesResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getMembersWorkspacesResponse = core.cast.identity<GetMembersWorkspacesResponse>();

/**
 * Cast schema for mapping API responses to the GetMembersWorkspacesResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getMembersWorkspacesResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'erased',
      'invitations',
      'members',
      'name',
      'slug',
      'timeZone',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      erased: raw['erased'],
      invitations:
        raw['invitations'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['invitations'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getMembersWorkspacesResponseInvitationsValueResponse.parse(v),
                ],
              ),
            )
          : (raw['invitations'] as any),
      members: raw['members'],
      name: raw['name'],
      slug: raw['slug'],
      timeZone: raw['timeZone'],
    };
  },
  ['erased', 'invitations', 'members', 'name', 'slug', 'timeZone'],
);

/**
 * Cast schema for mapping the GetMembersWorkspacesResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getMembersWorkspacesResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      erased: raw['erased'],
      invitations:
        raw['invitations'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['invitations'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getMembersWorkspacesResponseInvitationsValueRequest.parse(v),
                ],
              ),
            )
          : (raw['invitations'] as any),
      members: raw['members'],
      name: raw['name'],
      slug: raw['slug'],
      timeZone: raw['timeZone'],
    };
  },
  ['erased', 'invitations', 'members', 'name', 'slug', 'timeZone'],
);

import * as core from '../../../../core';
import { ApiScope, apiScope } from '../../../types/ApiScope';

export interface GetKeysWorkspacesResponseOauthClientsValue {
  clientId: string;
  clientName: string;
  scopes: ApiScope[];
}

/**
 * Cast schema for the GetKeysWorkspacesResponseOauthClientsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getKeysWorkspacesResponseOauthClientsValue =
  core.cast.identity<GetKeysWorkspacesResponseOauthClientsValue>();

/**
 * Cast schema for mapping API responses to the GetKeysWorkspacesResponseOauthClientsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getKeysWorkspacesResponseOauthClientsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['clientId', 'clientName', 'scopes']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      clientId: raw['clientId'],
      clientName: raw['clientName'],
      scopes: raw['scopes'],
    };
  },
  ['clientId', 'clientName', 'scopes'],
);

/**
 * Cast schema for mapping the GetKeysWorkspacesResponseOauthClientsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getKeysWorkspacesResponseOauthClientsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { clientId: raw['clientId'], clientName: raw['clientName'], scopes: raw['scopes'] };
  },
  ['clientId', 'clientName', 'scopes'],
);

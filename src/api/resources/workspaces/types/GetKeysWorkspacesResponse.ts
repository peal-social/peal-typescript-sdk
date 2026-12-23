import * as core from '../../../../core';
import {
  GetKeysWorkspacesResponseApiKeysValue,
  getKeysWorkspacesResponseApiKeysValue,
  getKeysWorkspacesResponseApiKeysValueRequest,
  getKeysWorkspacesResponseApiKeysValueResponse,
} from './GetKeysWorkspacesResponseApiKeysValue';
import {
  GetKeysWorkspacesResponseOauthClientsValue,
  getKeysWorkspacesResponseOauthClientsValue,
  getKeysWorkspacesResponseOauthClientsValueRequest,
  getKeysWorkspacesResponseOauthClientsValueResponse,
} from './GetKeysWorkspacesResponseOauthClientsValue';

export interface GetKeysWorkspacesResponse {
  apiKeys: Record<string, GetKeysWorkspacesResponseApiKeysValue>;
  oauthClients: Record<string, GetKeysWorkspacesResponseOauthClientsValue>;
}

/**
 * Cast schema for the GetKeysWorkspacesResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getKeysWorkspacesResponse = core.cast.identity<GetKeysWorkspacesResponse>();

/**
 * Cast schema for mapping API responses to the GetKeysWorkspacesResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getKeysWorkspacesResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['apiKeys', 'oauthClients']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      apiKeys:
        raw['apiKeys'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['apiKeys'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getKeysWorkspacesResponseApiKeysValueResponse.parse(v),
              ]),
            )
          : (raw['apiKeys'] as any),
      oauthClients:
        raw['oauthClients'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['oauthClients'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getKeysWorkspacesResponseOauthClientsValueResponse.parse(v),
                ],
              ),
            )
          : (raw['oauthClients'] as any),
    };
  },
  ['apiKeys', 'oauthClients'],
);

/**
 * Cast schema for mapping the GetKeysWorkspacesResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getKeysWorkspacesResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      apiKeys:
        raw['apiKeys'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['apiKeys'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getKeysWorkspacesResponseApiKeysValueRequest.parse(v),
              ]),
            )
          : (raw['apiKeys'] as any),
      oauthClients:
        raw['oauthClients'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['oauthClients'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getKeysWorkspacesResponseOauthClientsValueRequest.parse(v),
                ],
              ),
            )
          : (raw['oauthClients'] as any),
    };
  },
  ['apiKeys', 'oauthClients'],
);

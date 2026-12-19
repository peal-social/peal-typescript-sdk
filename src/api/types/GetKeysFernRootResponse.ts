import * as core from '../../core';
import {
  GetKeysFernRootResponseApiKeysValue,
  getKeysFernRootResponseApiKeysValue,
  getKeysFernRootResponseApiKeysValueRequest,
  getKeysFernRootResponseApiKeysValueResponse,
} from './GetKeysFernRootResponseApiKeysValue';
import {
  GetKeysFernRootResponseOauthClientsValue,
  getKeysFernRootResponseOauthClientsValue,
  getKeysFernRootResponseOauthClientsValueRequest,
  getKeysFernRootResponseOauthClientsValueResponse,
} from './GetKeysFernRootResponseOauthClientsValue';

export interface GetKeysFernRootResponse {
  apiKeys: Record<string, GetKeysFernRootResponseApiKeysValue>;
  oauthClients: Record<string, GetKeysFernRootResponseOauthClientsValue>;
}

/**
 * Cast schema for the GetKeysFernRootResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getKeysFernRootResponse = core.cast.identity<GetKeysFernRootResponse>();

/**
 * Cast schema for mapping API responses to the GetKeysFernRootResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getKeysFernRootResponseResponse = core.cast.object(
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
                v == null ? v : getKeysFernRootResponseApiKeysValueResponse.parse(v),
              ]),
            )
          : (raw['apiKeys'] as any),
      oauthClients:
        raw['oauthClients'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['oauthClients'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getKeysFernRootResponseOauthClientsValueResponse.parse(v),
                ],
              ),
            )
          : (raw['oauthClients'] as any),
    };
  },
  ['apiKeys', 'oauthClients'],
);

/**
 * Cast schema for mapping the GetKeysFernRootResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getKeysFernRootResponseRequest = core.cast.object(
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
                v == null ? v : getKeysFernRootResponseApiKeysValueRequest.parse(v),
              ]),
            )
          : (raw['apiKeys'] as any),
      oauthClients:
        raw['oauthClients'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['oauthClients'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getKeysFernRootResponseOauthClientsValueRequest.parse(v),
                ],
              ),
            )
          : (raw['oauthClients'] as any),
    };
  },
  ['apiKeys', 'oauthClients'],
);

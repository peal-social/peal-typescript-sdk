import * as core from '../../../../core';
import {
  GetConnectionsResponseConnectLinksValue,
  getConnectionsResponseConnectLinksValue,
  getConnectionsResponseConnectLinksValueRequest,
  getConnectionsResponseConnectLinksValueResponse,
} from './GetConnectionsResponseConnectLinksValue';
import {
  GetConnectionsResponseConnectionsValue,
  getConnectionsResponseConnectionsValue,
  getConnectionsResponseConnectionsValueRequest,
  getConnectionsResponseConnectionsValueResponse,
} from './GetConnectionsResponseConnectionsValue';

export interface GetConnectionsResponse {
  connectLinks: Record<string, GetConnectionsResponseConnectLinksValue>;
  connections: Record<string, GetConnectionsResponseConnectionsValue>;
}

/**
 * Cast schema for the GetConnectionsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getConnectionsResponse = core.cast.identity<GetConnectionsResponse>();

/**
 * Cast schema for mapping API responses to the GetConnectionsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getConnectionsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['connectLinks', 'connections']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      connectLinks:
        raw['connectLinks'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['connectLinks'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getConnectionsResponseConnectLinksValueResponse.parse(v),
                ],
              ),
            )
          : (raw['connectLinks'] as any),
      connections:
        raw['connections'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['connections'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getConnectionsResponseConnectionsValueResponse.parse(v),
                ],
              ),
            )
          : (raw['connections'] as any),
    };
  },
  ['connectLinks', 'connections'],
);

/**
 * Cast schema for mapping the GetConnectionsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getConnectionsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      connectLinks:
        raw['connectLinks'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['connectLinks'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getConnectionsResponseConnectLinksValueRequest.parse(v),
                ],
              ),
            )
          : (raw['connectLinks'] as any),
      connections:
        raw['connections'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['connections'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getConnectionsResponseConnectionsValueRequest.parse(v),
                ],
              ),
            )
          : (raw['connections'] as any),
    };
  },
  ['connectLinks', 'connections'],
);

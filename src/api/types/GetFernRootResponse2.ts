import * as core from '../../core';
import {
  GetFernRootResponseConnectLinksValue,
  getFernRootResponseConnectLinksValue,
  getFernRootResponseConnectLinksValueRequest,
  getFernRootResponseConnectLinksValueResponse,
} from './GetFernRootResponseConnectLinksValue';
import {
  GetFernRootResponseConnectionsValue,
  getFernRootResponseConnectionsValue,
  getFernRootResponseConnectionsValueRequest,
  getFernRootResponseConnectionsValueResponse,
} from './GetFernRootResponseConnectionsValue';

export interface GetFernRootResponse2 {
  connectLinks: Record<string, GetFernRootResponseConnectLinksValue>;
  connections: Record<string, GetFernRootResponseConnectionsValue>;
}

/**
 * Cast schema for the GetFernRootResponse2 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponse2 = core.cast.identity<GetFernRootResponse2>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponse2 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponse2Response = core.cast.object(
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
                  v == null ? v : getFernRootResponseConnectLinksValueResponse.parse(v),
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
                  v == null ? v : getFernRootResponseConnectionsValueResponse.parse(v),
                ],
              ),
            )
          : (raw['connections'] as any),
    };
  },
  ['connectLinks', 'connections'],
);

/**
 * Cast schema for mapping the GetFernRootResponse2 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponse2Request = core.cast.object(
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
                  v == null ? v : getFernRootResponseConnectLinksValueRequest.parse(v),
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
                  v == null ? v : getFernRootResponseConnectionsValueRequest.parse(v),
                ],
              ),
            )
          : (raw['connections'] as any),
    };
  },
  ['connectLinks', 'connections'],
);

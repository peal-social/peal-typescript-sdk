import * as core from '../../../../core';
import {
  ConnectSession,
  connectSession,
  connectSessionRequest,
  connectSessionResponse,
} from '../../../types/ConnectSession';

export interface GetConnectSessionsResponse {
  /** Short-lived white-label `/connect/:token` social OAuth session. */
  data: ConnectSession;
}

/**
 * Cast schema for the GetConnectSessionsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getConnectSessionsResponse = core.cast.identity<GetConnectSessionsResponse>();

/**
 * Cast schema for mapping API responses to the GetConnectSessionsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getConnectSessionsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: raw['data'] == null ? raw['data'] : connectSessionResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the GetConnectSessionsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getConnectSessionsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { data: raw['data'] == null ? raw['data'] : connectSessionRequest.parse(raw['data']) };
  },
  ['data'],
);

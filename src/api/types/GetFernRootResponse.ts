import * as core from '../../core';
import {
  GetFernRootResponseAccountsValue,
  getFernRootResponseAccountsValue,
  getFernRootResponseAccountsValueRequest,
  getFernRootResponseAccountsValueResponse,
} from './GetFernRootResponseAccountsValue';
import {
  GetFernRootResponseProposalsValue,
  getFernRootResponseProposalsValue,
  getFernRootResponseProposalsValueRequest,
  getFernRootResponseProposalsValueResponse,
} from './GetFernRootResponseProposalsValue';

export interface GetFernRootResponse {
  accounts: Record<string, GetFernRootResponseAccountsValue>;
  proposals: Record<string, GetFernRootResponseProposalsValue>;
}

/**
 * Cast schema for the GetFernRootResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponse = core.cast.identity<GetFernRootResponse>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['accounts', 'proposals']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      accounts:
        raw['accounts'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['accounts'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getFernRootResponseAccountsValueResponse.parse(v),
              ]),
            )
          : (raw['accounts'] as any),
      proposals:
        raw['proposals'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['proposals'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getFernRootResponseProposalsValueResponse.parse(v),
              ]),
            )
          : (raw['proposals'] as any),
    };
  },
  ['accounts', 'proposals'],
);

/**
 * Cast schema for mapping the GetFernRootResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      accounts:
        raw['accounts'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['accounts'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getFernRootResponseAccountsValueRequest.parse(v),
              ]),
            )
          : (raw['accounts'] as any),
      proposals:
        raw['proposals'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['proposals'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getFernRootResponseProposalsValueRequest.parse(v),
              ]),
            )
          : (raw['proposals'] as any),
    };
  },
  ['accounts', 'proposals'],
);

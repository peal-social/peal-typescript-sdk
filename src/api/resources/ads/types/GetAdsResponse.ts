import * as core from '../../../../core';
import {
  GetAdsResponseAccountsValue,
  getAdsResponseAccountsValue,
  getAdsResponseAccountsValueRequest,
  getAdsResponseAccountsValueResponse,
} from './GetAdsResponseAccountsValue';
import {
  GetAdsResponseProposalsValue,
  getAdsResponseProposalsValue,
  getAdsResponseProposalsValueRequest,
  getAdsResponseProposalsValueResponse,
} from './GetAdsResponseProposalsValue';

export interface GetAdsResponse {
  accounts: Record<string, GetAdsResponseAccountsValue>;
  proposals: Record<string, GetAdsResponseProposalsValue>;
}

/**
 * Cast schema for the GetAdsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getAdsResponse = core.cast.identity<GetAdsResponse>();

/**
 * Cast schema for mapping API responses to the GetAdsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getAdsResponseResponse = core.cast.object(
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
                v == null ? v : getAdsResponseAccountsValueResponse.parse(v),
              ]),
            )
          : (raw['accounts'] as any),
      proposals:
        raw['proposals'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['proposals'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getAdsResponseProposalsValueResponse.parse(v),
              ]),
            )
          : (raw['proposals'] as any),
    };
  },
  ['accounts', 'proposals'],
);

/**
 * Cast schema for mapping the GetAdsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getAdsResponseRequest = core.cast.object(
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
                v == null ? v : getAdsResponseAccountsValueRequest.parse(v),
              ]),
            )
          : (raw['accounts'] as any),
      proposals:
        raw['proposals'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['proposals'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : getAdsResponseProposalsValueRequest.parse(v),
              ]),
            )
          : (raw['proposals'] as any),
    };
  },
  ['accounts', 'proposals'],
);

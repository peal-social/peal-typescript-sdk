import * as core from '../../../../core';
import { Profile, profile, profileRequest, profileResponse } from '../../../types/Profile';
import {
  PaginationMeta,
  paginationMeta,
  paginationMetaRequest,
  paginationMetaResponse,
} from '../../../types/PaginationMeta';

export interface ListProfilesResponse {
  data: Profile[];
  /** Opaque keyset pagination cursor metadata. */
  pagination: PaginationMeta;
}

/**
 * Cast schema for the ListProfilesResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const listProfilesResponse = core.cast.identity<ListProfilesResponse>();

/**
 * Cast schema for mapping API responses to the ListProfilesResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const listProfilesResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data', 'pagination']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) => (v == null ? v : profileResponse.parse(v)))
        : (raw['data'] as any),
      pagination:
        raw['pagination'] == null
          ? raw['pagination']
          : paginationMetaResponse.parse(raw['pagination']),
    };
  },
  ['data', 'pagination'],
);

/**
 * Cast schema for mapping the ListProfilesResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const listProfilesResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data: Array.isArray(raw['data'])
        ? (raw['data'] as any[]).map((v: any) => (v == null ? v : profileRequest.parse(v)))
        : (raw['data'] as any),
      pagination:
        raw['pagination'] == null
          ? raw['pagination']
          : paginationMetaRequest.parse(raw['pagination']),
    };
  },
  ['data', 'pagination'],
);

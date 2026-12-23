import * as core from '../../../../core';
import { Profile, profile, profileRequest, profileResponse } from '../../../types/Profile';

export interface GetProfilesResponse {
  /** Multi-tenant customer profile grouping connected social & ad accounts. */
  data: Profile;
}

/**
 * Cast schema for the GetProfilesResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getProfilesResponse = core.cast.identity<GetProfilesResponse>();

/**
 * Cast schema for mapping API responses to the GetProfilesResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getProfilesResponseResponse = core.cast.object(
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
      data: raw['data'] == null ? raw['data'] : profileResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the GetProfilesResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getProfilesResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { data: raw['data'] == null ? raw['data'] : profileRequest.parse(raw['data']) };
  },
  ['data'],
);

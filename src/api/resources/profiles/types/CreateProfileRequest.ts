import * as core from '../../../../core';

/**
 * Payload for creating a multi-tenant customer profile.
 */
export interface CreateProfileRequest {
  displayName: string;
  externalId: string;
  metadata?: Record<string, string>;
  timeZone?: string;
}

/**
 * Cast schema for the CreateProfileRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createProfileRequest = core.cast.identity<CreateProfileRequest>();

/**
 * Cast schema for mapping API responses to the CreateProfileRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createProfileRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['displayName', 'externalId', 'metadata', 'timeZone']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      displayName: raw['displayName'],
      externalId: raw['externalId'],
      metadata: raw['metadata'],
      timeZone: raw['timeZone'],
    };
  },
  ['displayName', 'externalId'],
);

/**
 * Cast schema for mapping the CreateProfileRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createProfileRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      displayName: raw['displayName'],
      externalId: raw['externalId'],
      metadata: raw['metadata'],
      timeZone: raw['timeZone'],
    };
  },
  ['displayName', 'externalId'],
);

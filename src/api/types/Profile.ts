import * as core from '../../core';

/**
 * Multi-tenant customer profile grouping connected social & ad accounts.
 */
export interface Profile {
  createdAt: string;
  displayName: string;
  externalId: string;
  id: string;
  metadata: Record<string, string>;
  organizationId: string;
  timeZone: string;
  updatedAt: string;
}

/**
 * Cast schema for the Profile model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const profile = core.cast.identity<Profile>();

/**
 * Cast schema for mapping API responses to the Profile application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const profileResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'createdAt',
      'displayName',
      'externalId',
      'id',
      'metadata',
      'organizationId',
      'timeZone',
      'updatedAt',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      createdAt: raw['createdAt'],
      displayName: raw['displayName'],
      externalId: raw['externalId'],
      id: raw['id'],
      metadata: raw['metadata'],
      organizationId: raw['organizationId'],
      timeZone: raw['timeZone'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'createdAt',
    'displayName',
    'externalId',
    'id',
    'metadata',
    'organizationId',
    'timeZone',
    'updatedAt',
  ],
);

/**
 * Cast schema for mapping the Profile application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const profileRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      createdAt: raw['createdAt'],
      displayName: raw['displayName'],
      externalId: raw['externalId'],
      id: raw['id'],
      metadata: raw['metadata'],
      organizationId: raw['organizationId'],
      timeZone: raw['timeZone'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'createdAt',
    'displayName',
    'externalId',
    'id',
    'metadata',
    'organizationId',
    'timeZone',
    'updatedAt',
  ],
);

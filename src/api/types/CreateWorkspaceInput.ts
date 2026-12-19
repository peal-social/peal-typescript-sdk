import * as core from '../../core';

export interface CreateWorkspaceInput {
  name: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  ownerId: string;
  slug: string;
  timeZone: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the CreateWorkspaceInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createWorkspaceInput = core.cast.identity<CreateWorkspaceInput>();

/**
 * Cast schema for mapping API responses to the CreateWorkspaceInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createWorkspaceInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['name', 'ownerId', 'slug', 'timeZone', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      name: raw['name'],
      ownerId: raw['ownerId'],
      slug: raw['slug'],
      timeZone: raw['timeZone'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['name', 'ownerId', 'slug', 'timeZone', 'workspaceId'],
);

/**
 * Cast schema for mapping the CreateWorkspaceInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createWorkspaceInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      name: raw['name'],
      ownerId: raw['ownerId'],
      slug: raw['slug'],
      timeZone: raw['timeZone'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['name', 'ownerId', 'slug', 'timeZone', 'workspaceId'],
);

import * as core from '../../core';

export interface SetXAnalyticsOptInInput {
  enabled: boolean;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  socialAccountId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the SetXAnalyticsOptInInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const setXAnalyticsOptInInput = core.cast.identity<SetXAnalyticsOptInInput>();

/**
 * Cast schema for mapping API responses to the SetXAnalyticsOptInInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const setXAnalyticsOptInInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['enabled', 'socialAccountId', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      enabled: raw['enabled'],
      socialAccountId: raw['socialAccountId'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['enabled', 'socialAccountId', 'workspaceId'],
);

/**
 * Cast schema for mapping the SetXAnalyticsOptInInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const setXAnalyticsOptInInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      enabled: raw['enabled'],
      socialAccountId: raw['socialAccountId'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['enabled', 'socialAccountId', 'workspaceId'],
);

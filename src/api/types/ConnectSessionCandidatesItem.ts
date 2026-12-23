import * as core from '../../core';

export interface ConnectSessionCandidatesItem {
  displayName: string;
  externalAccountId: string;
  handle: string;
}

/**
 * Cast schema for the ConnectSessionCandidatesItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const connectSessionCandidatesItem = core.cast.identity<ConnectSessionCandidatesItem>();

/**
 * Cast schema for mapping API responses to the ConnectSessionCandidatesItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const connectSessionCandidatesItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['displayName', 'externalAccountId', 'handle']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      displayName: raw['displayName'],
      externalAccountId: raw['externalAccountId'],
      handle: raw['handle'],
    };
  },
  ['displayName', 'externalAccountId', 'handle'],
);

/**
 * Cast schema for mapping the ConnectSessionCandidatesItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const connectSessionCandidatesItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      displayName: raw['displayName'],
      externalAccountId: raw['externalAccountId'],
      handle: raw['handle'],
    };
  },
  ['displayName', 'externalAccountId', 'handle'],
);

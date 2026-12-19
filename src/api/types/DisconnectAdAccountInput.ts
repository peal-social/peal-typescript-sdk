import * as core from '../../core';

export interface DisconnectAdAccountInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  adAccountId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the DisconnectAdAccountInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const disconnectAdAccountInput = core.cast.identity<DisconnectAdAccountInput>();

/**
 * Cast schema for mapping API responses to the DisconnectAdAccountInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const disconnectAdAccountInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['adAccountId', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, adAccountId: raw['adAccountId'], workspaceId: raw['workspaceId'] };
  },
  ['adAccountId', 'workspaceId'],
);

/**
 * Cast schema for mapping the DisconnectAdAccountInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const disconnectAdAccountInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { adAccountId: raw['adAccountId'], workspaceId: raw['workspaceId'] };
  },
  ['adAccountId', 'workspaceId'],
);

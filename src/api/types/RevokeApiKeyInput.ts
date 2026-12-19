import * as core from '../../core';

export interface RevokeApiKeyInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  apiKeyId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the RevokeApiKeyInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const revokeApiKeyInput = core.cast.identity<RevokeApiKeyInput>();

/**
 * Cast schema for mapping API responses to the RevokeApiKeyInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const revokeApiKeyInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['apiKeyId', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, apiKeyId: raw['apiKeyId'], workspaceId: raw['workspaceId'] };
  },
  ['apiKeyId', 'workspaceId'],
);

/**
 * Cast schema for mapping the RevokeApiKeyInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const revokeApiKeyInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { apiKeyId: raw['apiKeyId'], workspaceId: raw['workspaceId'] };
  },
  ['apiKeyId', 'workspaceId'],
);

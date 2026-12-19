import * as core from '../../core';
import { ApiScope, apiScope } from './ApiScope';

export interface IssueApiKeyInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  apiKeyId: string;
  digest: string;
  label: string;
  prefix: string;
  scopes: ApiScope[];
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the IssueApiKeyInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const issueApiKeyInput = core.cast.identity<IssueApiKeyInput>();

/**
 * Cast schema for mapping API responses to the IssueApiKeyInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const issueApiKeyInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'apiKeyId',
      'digest',
      'label',
      'prefix',
      'scopes',
      'workspaceId',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      apiKeyId: raw['apiKeyId'],
      digest: raw['digest'],
      label: raw['label'],
      prefix: raw['prefix'],
      scopes: raw['scopes'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['apiKeyId', 'digest', 'label', 'prefix', 'scopes', 'workspaceId'],
);

/**
 * Cast schema for mapping the IssueApiKeyInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const issueApiKeyInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      apiKeyId: raw['apiKeyId'],
      digest: raw['digest'],
      label: raw['label'],
      prefix: raw['prefix'],
      scopes: raw['scopes'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['apiKeyId', 'digest', 'label', 'prefix', 'scopes', 'workspaceId'],
);

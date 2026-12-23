import * as core from '../../../../core';
import { ApiScope, apiScope } from '../../../types/ApiScope';

export interface GetKeysWorkspacesResponseApiKeysValue {
  label: string;
  prefix: string;
  scopes: ApiScope[];
}

/**
 * Cast schema for the GetKeysWorkspacesResponseApiKeysValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getKeysWorkspacesResponseApiKeysValue =
  core.cast.identity<GetKeysWorkspacesResponseApiKeysValue>();

/**
 * Cast schema for mapping API responses to the GetKeysWorkspacesResponseApiKeysValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getKeysWorkspacesResponseApiKeysValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['label', 'prefix', 'scopes']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, label: raw['label'], prefix: raw['prefix'], scopes: raw['scopes'] };
  },
  ['label', 'prefix', 'scopes'],
);

/**
 * Cast schema for mapping the GetKeysWorkspacesResponseApiKeysValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getKeysWorkspacesResponseApiKeysValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { label: raw['label'], prefix: raw['prefix'], scopes: raw['scopes'] };
  },
  ['label', 'prefix', 'scopes'],
);

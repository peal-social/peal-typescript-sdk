import * as core from '../../core';

export interface GetFernRootResponseConnectLinksValue {
  expiresAt: string;
  label: string;
  maxUses: number;
  uses: number;
}

/**
 * Cast schema for the GetFernRootResponseConnectLinksValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponseConnectLinksValue =
  core.cast.identity<GetFernRootResponseConnectLinksValue>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponseConnectLinksValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponseConnectLinksValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['expiresAt', 'label', 'maxUses', 'uses']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      expiresAt: raw['expiresAt'],
      label: raw['label'],
      maxUses: raw['maxUses'],
      uses: raw['uses'],
    };
  },
  ['expiresAt', 'label', 'maxUses', 'uses'],
);

/**
 * Cast schema for mapping the GetFernRootResponseConnectLinksValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponseConnectLinksValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      expiresAt: raw['expiresAt'],
      label: raw['label'],
      maxUses: raw['maxUses'],
      uses: raw['uses'],
    };
  },
  ['expiresAt', 'label', 'maxUses', 'uses'],
);

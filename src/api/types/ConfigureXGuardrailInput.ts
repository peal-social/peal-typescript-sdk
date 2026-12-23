import * as core from '../../core';
import { XBillingMode, xBillingMode } from './XBillingMode';

export interface ConfigureXGuardrailInput {
  /** How a workspace handles X API publishing costs beyond its included monthly standard-post allowance. */
  mode: XBillingMode;
  monthlyCapCents: number;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the ConfigureXGuardrailInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configureXGuardrailInput = core.cast.identity<ConfigureXGuardrailInput>();

/**
 * Cast schema for mapping API responses to the ConfigureXGuardrailInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configureXGuardrailInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['mode', 'monthlyCapCents', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      mode: raw['mode'],
      monthlyCapCents: raw['monthlyCapCents'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['mode', 'monthlyCapCents', 'workspaceId'],
);

/**
 * Cast schema for mapping the ConfigureXGuardrailInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configureXGuardrailInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      mode: raw['mode'],
      monthlyCapCents: raw['monthlyCapCents'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['mode', 'monthlyCapCents', 'workspaceId'],
);

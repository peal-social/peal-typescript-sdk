import * as core from '../../../../core';
import { FinalizeConnectSessionRequest } from '../client/requests/FinalizeConnectSessionRequest';

/**
 * Request payload to finalize headless page/account selection.
 */
export type { FinalizeConnectSessionRequest };

/**
 * Cast schema for the FinalizeConnectSessionRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const finalizeConnectSessionRequest = core.cast.identity<FinalizeConnectSessionRequest>();

/**
 * Cast schema for mapping API responses to the FinalizeConnectSessionRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const finalizeConnectSessionRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['selectedAccountIds']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, selectedAccountIds: raw['selectedAccountIds'] };
  },
  ['selectedAccountIds'],
);

/**
 * Cast schema for mapping the FinalizeConnectSessionRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const finalizeConnectSessionRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { selectedAccountIds: raw['selectedAccountIds'] };
  },
  ['selectedAccountIds'],
);

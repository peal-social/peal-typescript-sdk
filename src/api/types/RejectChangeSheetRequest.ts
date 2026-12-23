import * as core from '../../core';

/**
 * Optional reason when rejecting a proposed Change Sheet.
 */
export interface RejectChangeSheetRequest {
  reason?: string;
}

/**
 * Cast schema for the RejectChangeSheetRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const rejectChangeSheetRequest = core.cast.identity<RejectChangeSheetRequest>();

/**
 * Cast schema for mapping API responses to the RejectChangeSheetRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const rejectChangeSheetRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['reason']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, reason: raw['reason'] };
}, []);

/**
 * Cast schema for mapping the RejectChangeSheetRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const rejectChangeSheetRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { reason: raw['reason'] };
}, []);

import * as core from '../../../../core';
import {
  AdChangeSheet,
  adChangeSheet,
  adChangeSheetRequest,
  adChangeSheetResponse,
} from '../../../types/AdChangeSheet';

export interface ProposeChangeSheetAdsResponse {
  /** Paid ads Change Sheet with structured diff, learning-phase flag, and audit trail. */
  data: AdChangeSheet;
}

/**
 * Cast schema for the ProposeChangeSheetAdsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const proposeChangeSheetAdsResponse = core.cast.identity<ProposeChangeSheetAdsResponse>();

/**
 * Cast schema for mapping API responses to the ProposeChangeSheetAdsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const proposeChangeSheetAdsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: raw['data'] == null ? raw['data'] : adChangeSheetResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the ProposeChangeSheetAdsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const proposeChangeSheetAdsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { data: raw['data'] == null ? raw['data'] : adChangeSheetRequest.parse(raw['data']) };
  },
  ['data'],
);

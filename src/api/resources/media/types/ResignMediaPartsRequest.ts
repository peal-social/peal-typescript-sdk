import * as core from '../../../../core';
import { ResignMediaPartsRequest } from '../client/requests/ResignMediaPartsRequest';

/**
 * Part numbers requiring fresh presigned S3 upload URLs.
 */
export type { ResignMediaPartsRequest };

/**
 * Cast schema for the ResignMediaPartsRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const resignMediaPartsRequest = core.cast.identity<ResignMediaPartsRequest>();

/**
 * Cast schema for mapping API responses to the ResignMediaPartsRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const resignMediaPartsRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['partNumbers']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, partNumbers: raw['partNumbers'] };
  },
  ['partNumbers'],
);

/**
 * Cast schema for mapping the ResignMediaPartsRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const resignMediaPartsRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { partNumbers: raw['partNumbers'] };
  },
  ['partNumbers'],
);

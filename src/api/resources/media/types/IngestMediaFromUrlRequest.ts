import * as core from '../../../../core';
import { MediaType, mediaType } from '../../../types/MediaType';

/**
 * Request payload to register/ingest media from an SSRF-checked public HTTPS URL.
 */
export interface IngestMediaFromUrlRequest {
  fileName: string;
  /** Supported media MIME types across Peal's 8 social platforms. */
  mimeType?: MediaType;
  profileId?: string;
  sourceUrl: string;
}

/**
 * Cast schema for the IngestMediaFromUrlRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const ingestMediaFromUrlRequest = core.cast.identity<IngestMediaFromUrlRequest>();

/**
 * Cast schema for mapping API responses to the IngestMediaFromUrlRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const ingestMediaFromUrlRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['fileName', 'mimeType', 'profileId', 'sourceUrl']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      fileName: raw['fileName'],
      mimeType: raw['mimeType'],
      profileId: raw['profileId'],
      sourceUrl: raw['sourceUrl'],
    };
  },
  ['fileName', 'sourceUrl'],
);

/**
 * Cast schema for mapping the IngestMediaFromUrlRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const ingestMediaFromUrlRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      fileName: raw['fileName'],
      mimeType: raw['mimeType'],
      profileId: raw['profileId'],
      sourceUrl: raw['sourceUrl'],
    };
  },
  ['fileName', 'sourceUrl'],
);

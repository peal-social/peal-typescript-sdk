import * as core from '../../core';

export interface ReserveMediaUploadResponseReply {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  mediaId: string;
}

/**
 * Cast schema for the ReserveMediaUploadResponseReply model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const reserveMediaUploadResponseReply =
  core.cast.identity<ReserveMediaUploadResponseReply>();

/**
 * Cast schema for mapping API responses to the ReserveMediaUploadResponseReply application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const reserveMediaUploadResponseReplyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['mediaId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, mediaId: raw['mediaId'] };
  },
  ['mediaId'],
);

/**
 * Cast schema for mapping the ReserveMediaUploadResponseReply application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const reserveMediaUploadResponseReplyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { mediaId: raw['mediaId'] };
  },
  ['mediaId'],
);

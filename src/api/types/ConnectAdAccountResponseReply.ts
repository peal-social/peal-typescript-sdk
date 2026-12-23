import * as core from '../../core';

export interface ConnectAdAccountResponseReply {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  adAccountId: string;
}

/**
 * Cast schema for the ConnectAdAccountResponseReply model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const connectAdAccountResponseReply = core.cast.identity<ConnectAdAccountResponseReply>();

/**
 * Cast schema for mapping API responses to the ConnectAdAccountResponseReply application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const connectAdAccountResponseReplyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['adAccountId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, adAccountId: raw['adAccountId'] };
  },
  ['adAccountId'],
);

/**
 * Cast schema for mapping the ConnectAdAccountResponseReply application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const connectAdAccountResponseReplyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { adAccountId: raw['adAccountId'] };
  },
  ['adAccountId'],
);

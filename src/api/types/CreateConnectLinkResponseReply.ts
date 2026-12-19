import * as core from '../../core';

export interface CreateConnectLinkResponseReply {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  connectLinkId: string;
}

/**
 * Cast schema for the CreateConnectLinkResponseReply model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createConnectLinkResponseReply = core.cast.identity<CreateConnectLinkResponseReply>();

/**
 * Cast schema for mapping API responses to the CreateConnectLinkResponseReply application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createConnectLinkResponseReplyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['connectLinkId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, connectLinkId: raw['connectLinkId'] };
  },
  ['connectLinkId'],
);

/**
 * Cast schema for mapping the CreateConnectLinkResponseReply application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createConnectLinkResponseReplyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { connectLinkId: raw['connectLinkId'] };
  },
  ['connectLinkId'],
);

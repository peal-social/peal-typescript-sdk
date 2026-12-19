import * as core from '../../core';

export interface ProposeAdChangeResponseReply {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  proposalId: string;
}

/**
 * Cast schema for the ProposeAdChangeResponseReply model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const proposeAdChangeResponseReply = core.cast.identity<ProposeAdChangeResponseReply>();

/**
 * Cast schema for mapping API responses to the ProposeAdChangeResponseReply application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const proposeAdChangeResponseReplyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['proposalId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, proposalId: raw['proposalId'] };
  },
  ['proposalId'],
);

/**
 * Cast schema for mapping the ProposeAdChangeResponseReply application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const proposeAdChangeResponseReplyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { proposalId: raw['proposalId'] };
  },
  ['proposalId'],
);

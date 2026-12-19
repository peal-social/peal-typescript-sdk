import * as core from '../../core';

export interface ConnectSocialAccountResponseReply {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  socialAccountId: string;
}

/**
 * Cast schema for the ConnectSocialAccountResponseReply model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const connectSocialAccountResponseReply =
  core.cast.identity<ConnectSocialAccountResponseReply>();

/**
 * Cast schema for mapping API responses to the ConnectSocialAccountResponseReply application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const connectSocialAccountResponseReplyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['socialAccountId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, socialAccountId: raw['socialAccountId'] };
  },
  ['socialAccountId'],
);

/**
 * Cast schema for mapping the ConnectSocialAccountResponseReply application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const connectSocialAccountResponseReplyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { socialAccountId: raw['socialAccountId'] };
  },
  ['socialAccountId'],
);

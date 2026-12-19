import * as core from '../../core';

/**
 * Individual event stream commit entry inside a CommandReceipt.
 */
export interface StreamCommit {
  sig?: string | null;
  stream: string;
  version: number;
}

/**
 * Cast schema for the StreamCommit model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const streamCommit = core.cast.identity<StreamCommit>();

/**
 * Cast schema for mapping API responses to the StreamCommit application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const streamCommitResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['sig', 'stream', 'version']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, sig: raw['sig'], stream: raw['stream'], version: raw['version'] };
  },
  ['stream', 'version'],
);

/**
 * Cast schema for mapping the StreamCommit application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const streamCommitRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { sig: raw['sig'], stream: raw['stream'], version: raw['version'] };
  },
  ['stream', 'version'],
);

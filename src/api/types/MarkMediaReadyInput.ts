import * as core from '../../core';

export interface MarkMediaReadyInput {
  byteSize: number;
  durationMs: number | null;
  height: number | null;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  mediaId: string;
  sha256: string;
  width: number | null;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the MarkMediaReadyInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const markMediaReadyInput = core.cast.identity<MarkMediaReadyInput>();

/**
 * Cast schema for mapping API responses to the MarkMediaReadyInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const markMediaReadyInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'byteSize',
      'durationMs',
      'height',
      'mediaId',
      'sha256',
      'width',
      'workspaceId',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      byteSize: raw['byteSize'],
      durationMs: raw['durationMs'],
      height: raw['height'],
      mediaId: raw['mediaId'],
      sha256: raw['sha256'],
      width: raw['width'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['byteSize', 'durationMs', 'height', 'mediaId', 'sha256', 'width', 'workspaceId'],
);

/**
 * Cast schema for mapping the MarkMediaReadyInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const markMediaReadyInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      byteSize: raw['byteSize'],
      durationMs: raw['durationMs'],
      height: raw['height'],
      mediaId: raw['mediaId'],
      sha256: raw['sha256'],
      width: raw['width'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['byteSize', 'durationMs', 'height', 'mediaId', 'sha256', 'width', 'workspaceId'],
);

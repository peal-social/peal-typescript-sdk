import * as core from '../../core';

export interface DeleteMediaAssetInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  mediaId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the DeleteMediaAssetInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const deleteMediaAssetInput = core.cast.identity<DeleteMediaAssetInput>();

/**
 * Cast schema for mapping API responses to the DeleteMediaAssetInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const deleteMediaAssetInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['mediaId', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, mediaId: raw['mediaId'], workspaceId: raw['workspaceId'] };
  },
  ['mediaId', 'workspaceId'],
);

/**
 * Cast schema for mapping the DeleteMediaAssetInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const deleteMediaAssetInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { mediaId: raw['mediaId'], workspaceId: raw['workspaceId'] };
  },
  ['mediaId', 'workspaceId'],
);

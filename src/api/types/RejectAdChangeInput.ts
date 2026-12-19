import * as core from '../../core';

export interface RejectAdChangeInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  proposalId: string;
  reason: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the RejectAdChangeInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const rejectAdChangeInput = core.cast.identity<RejectAdChangeInput>();

/**
 * Cast schema for mapping API responses to the RejectAdChangeInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const rejectAdChangeInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['proposalId', 'reason', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      proposalId: raw['proposalId'],
      reason: raw['reason'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['proposalId', 'reason', 'workspaceId'],
);

/**
 * Cast schema for mapping the RejectAdChangeInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const rejectAdChangeInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      proposalId: raw['proposalId'],
      reason: raw['reason'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['proposalId', 'reason', 'workspaceId'],
);

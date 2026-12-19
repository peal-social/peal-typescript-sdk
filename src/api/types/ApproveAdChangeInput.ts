import * as core from '../../core';

export interface ApproveAdChangeInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  adAccountId: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  proposalId: string;
  remainingDaysInMonth?: number;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the ApproveAdChangeInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const approveAdChangeInput = core.cast.identity<ApproveAdChangeInput>();

/**
 * Cast schema for mapping API responses to the ApproveAdChangeInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const approveAdChangeInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'proposalId',
      'remainingDaysInMonth',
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
      adAccountId: raw['adAccountId'],
      proposalId: raw['proposalId'],
      remainingDaysInMonth: raw['remainingDaysInMonth'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['adAccountId', 'proposalId', 'workspaceId'],
);

/**
 * Cast schema for mapping the ApproveAdChangeInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const approveAdChangeInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      proposalId: raw['proposalId'],
      remainingDaysInMonth: raw['remainingDaysInMonth'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['adAccountId', 'proposalId', 'workspaceId'],
);

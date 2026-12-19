import * as core from '../../core';
import { AdChangeKind, adChangeKind } from './AdChangeKind';
import { AdNetwork, adNetwork } from './AdNetwork';

export interface ProposeAdChangeInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  adAccountId: string;
  campaignId: string | null;
  currentValue: string;
  estimatedDailySpendDeltaCents: number;
  field: string;
  /** Type of ad change proposed in the human-approved Change Sheet. */
  kind: AdChangeKind;
  linkedPostId: string | null;
  /** Supported paid advertising networks in Peal V2. */
  network: AdNetwork;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  proposalId: string;
  proposedDailyBudgetCents: number;
  proposedValue: string;
  rationale: string;
  targetRef: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the ProposeAdChangeInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const proposeAdChangeInput = core.cast.identity<ProposeAdChangeInput>();

/**
 * Cast schema for mapping API responses to the ProposeAdChangeInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const proposeAdChangeInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'campaignId',
      'currentValue',
      'estimatedDailySpendDeltaCents',
      'field',
      'kind',
      'linkedPostId',
      'network',
      'proposalId',
      'proposedDailyBudgetCents',
      'proposedValue',
      'rationale',
      'targetRef',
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
      campaignId: raw['campaignId'],
      currentValue: raw['currentValue'],
      estimatedDailySpendDeltaCents: raw['estimatedDailySpendDeltaCents'],
      field: raw['field'],
      kind: raw['kind'],
      linkedPostId: raw['linkedPostId'],
      network: raw['network'],
      proposalId: raw['proposalId'],
      proposedDailyBudgetCents: raw['proposedDailyBudgetCents'],
      proposedValue: raw['proposedValue'],
      rationale: raw['rationale'],
      targetRef: raw['targetRef'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'adAccountId',
    'campaignId',
    'currentValue',
    'estimatedDailySpendDeltaCents',
    'field',
    'kind',
    'linkedPostId',
    'network',
    'proposalId',
    'proposedDailyBudgetCents',
    'proposedValue',
    'rationale',
    'targetRef',
    'workspaceId',
  ],
);

/**
 * Cast schema for mapping the ProposeAdChangeInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const proposeAdChangeInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      campaignId: raw['campaignId'],
      currentValue: raw['currentValue'],
      estimatedDailySpendDeltaCents: raw['estimatedDailySpendDeltaCents'],
      field: raw['field'],
      kind: raw['kind'],
      linkedPostId: raw['linkedPostId'],
      network: raw['network'],
      proposalId: raw['proposalId'],
      proposedDailyBudgetCents: raw['proposedDailyBudgetCents'],
      proposedValue: raw['proposedValue'],
      rationale: raw['rationale'],
      targetRef: raw['targetRef'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'adAccountId',
    'campaignId',
    'currentValue',
    'estimatedDailySpendDeltaCents',
    'field',
    'kind',
    'linkedPostId',
    'network',
    'proposalId',
    'proposedDailyBudgetCents',
    'proposedValue',
    'rationale',
    'targetRef',
    'workspaceId',
  ],
);

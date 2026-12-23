import * as core from '../../../../core';
import { AdChangeKind, adChangeKind } from '../../../types/AdChangeKind';
import { AdNetwork, adNetwork } from '../../../types/AdNetwork';
import { AdChangeStatus, adChangeStatus } from '../../../types/AdChangeStatus';

export interface GetAdsResponseProposalsValue {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  adAccountId: string;
  approvedBy?: string | null;
  currentValue: string;
  estimatedDailySpendDeltaCents?: number;
  field: string;
  /** Type of ad change proposed in the human-approved Change Sheet. */
  kind: AdChangeKind;
  liveVerifiedValue?: string | null;
  /** The ad network. */
  network: AdNetwork;
  previousValueSnapshot?: string | null;
  proposedDailyBudgetCents?: number;
  proposedValue: string;
  rationale: string;
  /** Lifecycle state of a Change Sheet proposal. */
  status: AdChangeStatus;
  targetRef?: string;
}

/**
 * Cast schema for the GetAdsResponseProposalsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getAdsResponseProposalsValue = core.cast.identity<GetAdsResponseProposalsValue>();

/**
 * Cast schema for mapping API responses to the GetAdsResponseProposalsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getAdsResponseProposalsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'approvedBy',
      'currentValue',
      'estimatedDailySpendDeltaCents',
      'field',
      'kind',
      'liveVerifiedValue',
      'network',
      'previousValueSnapshot',
      'proposedDailyBudgetCents',
      'proposedValue',
      'rationale',
      'status',
      'targetRef',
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
      approvedBy: raw['approvedBy'],
      currentValue: raw['currentValue'],
      estimatedDailySpendDeltaCents: raw['estimatedDailySpendDeltaCents'],
      field: raw['field'],
      kind: raw['kind'],
      liveVerifiedValue: raw['liveVerifiedValue'],
      network: raw['network'],
      previousValueSnapshot: raw['previousValueSnapshot'],
      proposedDailyBudgetCents: raw['proposedDailyBudgetCents'],
      proposedValue: raw['proposedValue'],
      rationale: raw['rationale'],
      status: raw['status'],
      targetRef: raw['targetRef'],
    };
  },
  [
    'adAccountId',
    'currentValue',
    'field',
    'kind',
    'network',
    'proposedValue',
    'rationale',
    'status',
  ],
);

/**
 * Cast schema for mapping the GetAdsResponseProposalsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getAdsResponseProposalsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      approvedBy: raw['approvedBy'],
      currentValue: raw['currentValue'],
      estimatedDailySpendDeltaCents: raw['estimatedDailySpendDeltaCents'],
      field: raw['field'],
      kind: raw['kind'],
      liveVerifiedValue: raw['liveVerifiedValue'],
      network: raw['network'],
      previousValueSnapshot: raw['previousValueSnapshot'],
      proposedDailyBudgetCents: raw['proposedDailyBudgetCents'],
      proposedValue: raw['proposedValue'],
      rationale: raw['rationale'],
      status: raw['status'],
      targetRef: raw['targetRef'],
    };
  },
  [
    'adAccountId',
    'currentValue',
    'field',
    'kind',
    'network',
    'proposedValue',
    'rationale',
    'status',
  ],
);

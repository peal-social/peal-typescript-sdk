import * as core from '../../core';
import { AdChangeKind, adChangeKind } from './AdChangeKind';
import { AdNetwork, adNetwork } from './AdNetwork';
import {
  AdChangeSheetProposedByKind,
  adChangeSheetProposedByKind,
} from './AdChangeSheetProposedByKind';
import { AdChangeStatus, adChangeStatus } from './AdChangeStatus';
import { Iso4217Currency } from './Iso4217Currency';

/**
 * Paid ads Change Sheet with structured diff, learning-phase flag, and audit trail.
 */
export interface AdChangeSheet {
  adAccountId: string;
  approvedBy: string | null;
  budgetDeltaPct: number | null;
  createdAt: string;
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency: Iso4217Currency;
  currentValue: string;
  field: string;
  id: string;
  /** Type of ad change proposed in the human-approved Change Sheet. */
  kind: AdChangeKind;
  learningPhaseWarning: boolean;
  /** The ad network. */
  network: AdNetwork;
  proposedBy: string;
  proposedByKind: AdChangeSheetProposedByKind;
  proposedValue: string;
  rationale: string;
  /** Lifecycle state of a Change Sheet proposal. */
  status: AdChangeStatus;
  targetRef: string;
}

export namespace AdChangeSheet {
  export type ProposedByKind = AdChangeSheetProposedByKind;
  export const ProposedByKind = AdChangeSheetProposedByKind;
}

/**
 * Cast schema for the AdChangeSheet model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const adChangeSheet = core.cast.identity<AdChangeSheet>();

/**
 * Cast schema for mapping API responses to the AdChangeSheet application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const adChangeSheetResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'approvedBy',
      'budgetDeltaPct',
      'createdAt',
      'currency',
      'currentValue',
      'field',
      'id',
      'kind',
      'learningPhaseWarning',
      'network',
      'proposedBy',
      'proposedByKind',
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
      budgetDeltaPct: raw['budgetDeltaPct'],
      createdAt: raw['createdAt'],
      currency: raw['currency'],
      currentValue: raw['currentValue'],
      field: raw['field'],
      id: raw['id'],
      kind: raw['kind'],
      learningPhaseWarning: raw['learningPhaseWarning'],
      network: raw['network'],
      proposedBy: raw['proposedBy'],
      proposedByKind: raw['proposedByKind'],
      proposedValue: raw['proposedValue'],
      rationale: raw['rationale'],
      status: raw['status'],
      targetRef: raw['targetRef'],
    };
  },
  [
    'adAccountId',
    'approvedBy',
    'budgetDeltaPct',
    'createdAt',
    'currency',
    'currentValue',
    'field',
    'id',
    'kind',
    'learningPhaseWarning',
    'network',
    'proposedBy',
    'proposedByKind',
    'proposedValue',
    'rationale',
    'status',
    'targetRef',
  ],
);

/**
 * Cast schema for mapping the AdChangeSheet application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const adChangeSheetRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      approvedBy: raw['approvedBy'],
      budgetDeltaPct: raw['budgetDeltaPct'],
      createdAt: raw['createdAt'],
      currency: raw['currency'],
      currentValue: raw['currentValue'],
      field: raw['field'],
      id: raw['id'],
      kind: raw['kind'],
      learningPhaseWarning: raw['learningPhaseWarning'],
      network: raw['network'],
      proposedBy: raw['proposedBy'],
      proposedByKind: raw['proposedByKind'],
      proposedValue: raw['proposedValue'],
      rationale: raw['rationale'],
      status: raw['status'],
      targetRef: raw['targetRef'],
    };
  },
  [
    'adAccountId',
    'approvedBy',
    'budgetDeltaPct',
    'createdAt',
    'currency',
    'currentValue',
    'field',
    'id',
    'kind',
    'learningPhaseWarning',
    'network',
    'proposedBy',
    'proposedByKind',
    'proposedValue',
    'rationale',
    'status',
    'targetRef',
  ],
);

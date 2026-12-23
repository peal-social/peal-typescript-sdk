import * as core from '../../../../core';
import { AdChangeKind, adChangeKind } from '../../../types/AdChangeKind';
import { AdNetwork, adNetwork } from '../../../types/AdNetwork';
import { Iso4217Currency } from '../../../types/Iso4217Currency';

/**
 * Agent or team member Change Sheet proposal (always created in `pendingApproval`, never self-approved).
 */
export interface ProposeChangeSheetRequest {
  adAccountId: string;
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency: Iso4217Currency;
  currentDailyBudgetMinorUnits?: number;
  currentValue: string;
  field: string;
  /** Type of ad change proposed in the human-approved Change Sheet. */
  kind: AdChangeKind;
  /** The ad network. */
  network: AdNetwork;
  proposedDailyBudgetMinorUnits?: number;
  proposedValue: string;
  rationale: string;
  targetRef: string;
}

/**
 * Cast schema for the ProposeChangeSheetRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const proposeChangeSheetRequest = core.cast.identity<ProposeChangeSheetRequest>();

/**
 * Cast schema for mapping API responses to the ProposeChangeSheetRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const proposeChangeSheetRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'currency',
      'currentDailyBudgetMinorUnits',
      'currentValue',
      'field',
      'kind',
      'network',
      'proposedDailyBudgetMinorUnits',
      'proposedValue',
      'rationale',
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
      currency: raw['currency'],
      currentDailyBudgetMinorUnits: raw['currentDailyBudgetMinorUnits'],
      currentValue: raw['currentValue'],
      field: raw['field'],
      kind: raw['kind'],
      network: raw['network'],
      proposedDailyBudgetMinorUnits: raw['proposedDailyBudgetMinorUnits'],
      proposedValue: raw['proposedValue'],
      rationale: raw['rationale'],
      targetRef: raw['targetRef'],
    };
  },
  [
    'adAccountId',
    'currency',
    'currentValue',
    'field',
    'kind',
    'network',
    'proposedValue',
    'rationale',
    'targetRef',
  ],
);

/**
 * Cast schema for mapping the ProposeChangeSheetRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const proposeChangeSheetRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      currency: raw['currency'],
      currentDailyBudgetMinorUnits: raw['currentDailyBudgetMinorUnits'],
      currentValue: raw['currentValue'],
      field: raw['field'],
      kind: raw['kind'],
      network: raw['network'],
      proposedDailyBudgetMinorUnits: raw['proposedDailyBudgetMinorUnits'],
      proposedValue: raw['proposedValue'],
      rationale: raw['rationale'],
      targetRef: raw['targetRef'],
    };
  },
  [
    'adAccountId',
    'currency',
    'currentValue',
    'field',
    'kind',
    'network',
    'proposedValue',
    'rationale',
    'targetRef',
  ],
);

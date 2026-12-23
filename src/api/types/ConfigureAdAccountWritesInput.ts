import * as core from '../../core';
import { Iso4217Currency } from './Iso4217Currency';

export interface ConfigureAdAccountWritesInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  adAccountId: string;
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency?: Iso4217Currency;
  dailyBudgetCapCents: number;
  enableWrites: boolean;
  monthlySpendCeilingCents: number;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the ConfigureAdAccountWritesInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configureAdAccountWritesInput = core.cast.identity<ConfigureAdAccountWritesInput>();

/**
 * Cast schema for mapping API responses to the ConfigureAdAccountWritesInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configureAdAccountWritesInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'currency',
      'dailyBudgetCapCents',
      'enableWrites',
      'monthlySpendCeilingCents',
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
      currency: raw['currency'],
      dailyBudgetCapCents: raw['dailyBudgetCapCents'],
      enableWrites: raw['enableWrites'],
      monthlySpendCeilingCents: raw['monthlySpendCeilingCents'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['adAccountId', 'dailyBudgetCapCents', 'enableWrites', 'monthlySpendCeilingCents', 'workspaceId'],
);

/**
 * Cast schema for mapping the ConfigureAdAccountWritesInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configureAdAccountWritesInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      currency: raw['currency'],
      dailyBudgetCapCents: raw['dailyBudgetCapCents'],
      enableWrites: raw['enableWrites'],
      monthlySpendCeilingCents: raw['monthlySpendCeilingCents'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['adAccountId', 'dailyBudgetCapCents', 'enableWrites', 'monthlySpendCeilingCents', 'workspaceId'],
);

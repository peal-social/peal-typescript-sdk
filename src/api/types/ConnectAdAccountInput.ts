import * as core from '../../core';
import { AttributionWindow, attributionWindow } from './AttributionWindow';
import { AdNetwork, adNetwork } from './AdNetwork';
import { Iso4217Currency } from './Iso4217Currency';

export interface ConnectAdAccountInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  adAccountId: string;
  /** ISO-4217 3-letter currency code for connected external ad accounts. */
  currency?: Iso4217Currency;
  /** Explicit paid-ads attribution window attached to every synced performance row so paid and organic metrics are never conflated (`28d_click` retained for persisted decode compatibility). */
  defaultAttributionWindow: AttributionWindow;
  displayName: string;
  externalAccountId: string;
  /** The ad network. */
  network: AdNetwork;
  vaultRef: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the ConnectAdAccountInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const connectAdAccountInput = core.cast.identity<ConnectAdAccountInput>();

/**
 * Cast schema for mapping API responses to the ConnectAdAccountInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const connectAdAccountInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'adAccountId',
      'currency',
      'defaultAttributionWindow',
      'displayName',
      'externalAccountId',
      'network',
      'vaultRef',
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
      defaultAttributionWindow: raw['defaultAttributionWindow'],
      displayName: raw['displayName'],
      externalAccountId: raw['externalAccountId'],
      network: raw['network'],
      vaultRef: raw['vaultRef'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'adAccountId',
    'defaultAttributionWindow',
    'displayName',
    'externalAccountId',
    'network',
    'vaultRef',
    'workspaceId',
  ],
);

/**
 * Cast schema for mapping the ConnectAdAccountInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const connectAdAccountInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      adAccountId: raw['adAccountId'],
      currency: raw['currency'],
      defaultAttributionWindow: raw['defaultAttributionWindow'],
      displayName: raw['displayName'],
      externalAccountId: raw['externalAccountId'],
      network: raw['network'],
      vaultRef: raw['vaultRef'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'adAccountId',
    'defaultAttributionWindow',
    'displayName',
    'externalAccountId',
    'network',
    'vaultRef',
    'workspaceId',
  ],
);

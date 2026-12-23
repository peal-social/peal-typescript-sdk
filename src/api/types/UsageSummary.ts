import * as core from '../../core';

/**
 * Workspace plan tier, connected account volume, and webhook DLQ usage summary.
 */
export interface UsageSummary {
  accountsConnected: number;
  dlqCount: number;
  planTier: string;
  postsPublishedThisMonth: number;
  profilesCount: number;
  webhookEndpointsActive: number;
  workspaceId: string;
}

/**
 * Cast schema for the UsageSummary model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const usageSummary = core.cast.identity<UsageSummary>();

/**
 * Cast schema for mapping API responses to the UsageSummary application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const usageSummaryResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'accountsConnected',
      'dlqCount',
      'planTier',
      'postsPublishedThisMonth',
      'profilesCount',
      'webhookEndpointsActive',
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
      accountsConnected: raw['accountsConnected'],
      dlqCount: raw['dlqCount'],
      planTier: raw['planTier'],
      postsPublishedThisMonth: raw['postsPublishedThisMonth'],
      profilesCount: raw['profilesCount'],
      webhookEndpointsActive: raw['webhookEndpointsActive'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'accountsConnected',
    'dlqCount',
    'planTier',
    'postsPublishedThisMonth',
    'profilesCount',
    'webhookEndpointsActive',
    'workspaceId',
  ],
);

/**
 * Cast schema for mapping the UsageSummary application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const usageSummaryRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      accountsConnected: raw['accountsConnected'],
      dlqCount: raw['dlqCount'],
      planTier: raw['planTier'],
      postsPublishedThisMonth: raw['postsPublishedThisMonth'],
      profilesCount: raw['profilesCount'],
      webhookEndpointsActive: raw['webhookEndpointsActive'],
      workspaceId: raw['workspaceId'],
    };
  },
  [
    'accountsConnected',
    'dlqCount',
    'planTier',
    'postsPublishedThisMonth',
    'profilesCount',
    'webhookEndpointsActive',
    'workspaceId',
  ],
);

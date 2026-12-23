import * as core from '../../../../core';
import {
  UsageSummary,
  usageSummary,
  usageSummaryRequest,
  usageSummaryResponse,
} from '../../../types/UsageSummary';

export interface GetUsageBillingResponse {
  /** Workspace plan tier, connected account volume, and webhook DLQ usage summary. */
  data: UsageSummary;
}

/**
 * Cast schema for the GetUsageBillingResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getUsageBillingResponse = core.cast.identity<GetUsageBillingResponse>();

/**
 * Cast schema for mapping API responses to the GetUsageBillingResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getUsageBillingResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['data']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      data: raw['data'] == null ? raw['data'] : usageSummaryResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the GetUsageBillingResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getUsageBillingResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { data: raw['data'] == null ? raw['data'] : usageSummaryRequest.parse(raw['data']) };
  },
  ['data'],
);

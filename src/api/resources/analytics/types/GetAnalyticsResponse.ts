import * as core from '../../../../core';
import {
  GetAnalyticsResponseOrganicPostsValue,
  getAnalyticsResponseOrganicPostsValue,
  getAnalyticsResponseOrganicPostsValueRequest,
  getAnalyticsResponseOrganicPostsValueResponse,
} from './GetAnalyticsResponseOrganicPostsValue';
import {
  AdPerformanceRow,
  adPerformanceRow,
  adPerformanceRowRequest,
  adPerformanceRowResponse,
} from '../../../types/AdPerformanceRow';

export interface GetAnalyticsResponse {
  organicPosts: Record<string, GetAnalyticsResponseOrganicPostsValue>;
  paidCampaigns: Record<string, AdPerformanceRow>;
}

/**
 * Cast schema for the GetAnalyticsResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getAnalyticsResponse = core.cast.identity<GetAnalyticsResponse>();

/**
 * Cast schema for mapping API responses to the GetAnalyticsResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getAnalyticsResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['organicPosts', 'paidCampaigns']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      organicPosts:
        raw['organicPosts'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['organicPosts'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getAnalyticsResponseOrganicPostsValueResponse.parse(v),
                ],
              ),
            )
          : (raw['organicPosts'] as any),
      paidCampaigns:
        raw['paidCampaigns'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['paidCampaigns'] as object).map(
                ([k, v]: [string, any]) => [k, v == null ? v : adPerformanceRowResponse.parse(v)],
              ),
            )
          : (raw['paidCampaigns'] as any),
    };
  },
  ['organicPosts', 'paidCampaigns'],
);

/**
 * Cast schema for mapping the GetAnalyticsResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getAnalyticsResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      organicPosts:
        raw['organicPosts'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['organicPosts'] as object).map(
                ([k, v]: [string, any]) => [
                  k,
                  v == null ? v : getAnalyticsResponseOrganicPostsValueRequest.parse(v),
                ],
              ),
            )
          : (raw['organicPosts'] as any),
      paidCampaigns:
        raw['paidCampaigns'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['paidCampaigns'] as object).map(
                ([k, v]: [string, any]) => [k, v == null ? v : adPerformanceRowRequest.parse(v)],
              ),
            )
          : (raw['paidCampaigns'] as any),
    };
  },
  ['organicPosts', 'paidCampaigns'],
);

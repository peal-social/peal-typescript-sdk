import * as core from '../../core';
import {
  GetFernRootResponseOrganicPostsValue,
  getFernRootResponseOrganicPostsValue,
  getFernRootResponseOrganicPostsValueRequest,
  getFernRootResponseOrganicPostsValueResponse,
} from './GetFernRootResponseOrganicPostsValue';
import {
  AdPerformanceRow,
  adPerformanceRow,
  adPerformanceRowRequest,
  adPerformanceRowResponse,
} from './AdPerformanceRow';

export interface GetFernRootResponse1 {
  organicPosts: Record<string, GetFernRootResponseOrganicPostsValue>;
  paidCampaigns: Record<string, AdPerformanceRow>;
}

/**
 * Cast schema for the GetFernRootResponse1 model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getFernRootResponse1 = core.cast.identity<GetFernRootResponse1>();

/**
 * Cast schema for mapping API responses to the GetFernRootResponse1 application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getFernRootResponse1Response = core.cast.object(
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
                  v == null ? v : getFernRootResponseOrganicPostsValueResponse.parse(v),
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
 * Cast schema for mapping the GetFernRootResponse1 application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getFernRootResponse1Request = core.cast.object(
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
                  v == null ? v : getFernRootResponseOrganicPostsValueRequest.parse(v),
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

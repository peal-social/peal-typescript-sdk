import * as core from '../../../../core';
import {
  ListWebhooksResponseEndpointsValue,
  listWebhooksResponseEndpointsValue,
  listWebhooksResponseEndpointsValueRequest,
  listWebhooksResponseEndpointsValueResponse,
} from './ListWebhooksResponseEndpointsValue';

export interface ListWebhooksResponse {
  endpoints: Record<string, ListWebhooksResponseEndpointsValue>;
}

/**
 * Cast schema for the ListWebhooksResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const listWebhooksResponse = core.cast.identity<ListWebhooksResponse>();

/**
 * Cast schema for mapping API responses to the ListWebhooksResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const listWebhooksResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['endpoints']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      endpoints:
        raw['endpoints'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['endpoints'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : listWebhooksResponseEndpointsValueResponse.parse(v),
              ]),
            )
          : (raw['endpoints'] as any),
    };
  },
  ['endpoints'],
);

/**
 * Cast schema for mapping the ListWebhooksResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const listWebhooksResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      endpoints:
        raw['endpoints'] != null
          ? globalThis.Object.fromEntries(
              globalThis.Object.entries(raw['endpoints'] as object).map(([k, v]: [string, any]) => [
                k,
                v == null ? v : listWebhooksResponseEndpointsValueRequest.parse(v),
              ]),
            )
          : (raw['endpoints'] as any),
    };
  },
  ['endpoints'],
);

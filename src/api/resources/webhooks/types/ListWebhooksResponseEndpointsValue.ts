import * as core from '../../../../core';

export interface ListWebhooksResponseEndpointsValue {
  createdAt: string;
  events: string[];
  url: string;
}

/**
 * Cast schema for the ListWebhooksResponseEndpointsValue model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const listWebhooksResponseEndpointsValue =
  core.cast.identity<ListWebhooksResponseEndpointsValue>();

/**
 * Cast schema for mapping API responses to the ListWebhooksResponseEndpointsValue application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const listWebhooksResponseEndpointsValueResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['createdAt', 'events', 'url']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, createdAt: raw['createdAt'], events: raw['events'], url: raw['url'] };
  },
  ['createdAt', 'events', 'url'],
);

/**
 * Cast schema for mapping the ListWebhooksResponseEndpointsValue application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const listWebhooksResponseEndpointsValueRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { createdAt: raw['createdAt'], events: raw['events'], url: raw['url'] };
  },
  ['createdAt', 'events', 'url'],
);

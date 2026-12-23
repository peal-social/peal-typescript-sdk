import * as core from '../../../../core';
import {
  TestWebhookDeliveryResponse,
  testWebhookDeliveryResponse,
  testWebhookDeliveryResponseRequest,
  testWebhookDeliveryResponseResponse,
} from '../../../types/TestWebhookDeliveryResponse';

export interface SendTestWebhooksResponse {
  /** Result of dispatching a synthetic Standard Webhooks test delivery. */
  data: TestWebhookDeliveryResponse;
}

/**
 * Cast schema for the SendTestWebhooksResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sendTestWebhooksResponse = core.cast.identity<SendTestWebhooksResponse>();

/**
 * Cast schema for mapping API responses to the SendTestWebhooksResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sendTestWebhooksResponseResponse = core.cast.object(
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
      data:
        raw['data'] == null ? raw['data'] : testWebhookDeliveryResponseResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the SendTestWebhooksResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sendTestWebhooksResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data:
        raw['data'] == null ? raw['data'] : testWebhookDeliveryResponseRequest.parse(raw['data']),
    };
  },
  ['data'],
);

import * as core from '../../core';
import {
  TestWebhookDeliveryResponseStatus,
  testWebhookDeliveryResponseStatus,
} from './TestWebhookDeliveryResponseStatus';

/**
 * Result of dispatching a synthetic Standard Webhooks test delivery.
 */
export interface TestWebhookDeliveryResponse {
  deliveryId: string;
  endpointId: string;
  eventType: string;
  status: TestWebhookDeliveryResponseStatus;
  statusCode: number | null;
}

export namespace TestWebhookDeliveryResponse {
  export type Status = TestWebhookDeliveryResponseStatus;
  export const Status = TestWebhookDeliveryResponseStatus;
}

/**
 * Cast schema for the TestWebhookDeliveryResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const testWebhookDeliveryResponse = core.cast.identity<TestWebhookDeliveryResponse>();

/**
 * Cast schema for mapping API responses to the TestWebhookDeliveryResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const testWebhookDeliveryResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'deliveryId',
      'endpointId',
      'eventType',
      'status',
      'statusCode',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      deliveryId: raw['deliveryId'],
      endpointId: raw['endpointId'],
      eventType: raw['eventType'],
      status: raw['status'],
      statusCode: raw['statusCode'],
    };
  },
  ['deliveryId', 'endpointId', 'eventType', 'status', 'statusCode'],
);

/**
 * Cast schema for mapping the TestWebhookDeliveryResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const testWebhookDeliveryResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      deliveryId: raw['deliveryId'],
      endpointId: raw['endpointId'],
      eventType: raw['eventType'],
      status: raw['status'],
      statusCode: raw['statusCode'],
    };
  },
  ['deliveryId', 'endpointId', 'eventType', 'status', 'statusCode'],
);

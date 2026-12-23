import * as core from '../../core';
import {
  ReplayWebhookDeliveryResponseStatus,
  replayWebhookDeliveryResponseStatus,
} from './ReplayWebhookDeliveryResponseStatus';

/**
 * Confirmation that a quarantined DLQ webhook delivery was queued for replay.
 */
export interface ReplayWebhookDeliveryResponse {
  deliveryId: string;
  endpointId: string;
  replayedAt: string;
  status: ReplayWebhookDeliveryResponseStatus;
}

export namespace ReplayWebhookDeliveryResponse {
  export type Status = ReplayWebhookDeliveryResponseStatus;
  export const Status = ReplayWebhookDeliveryResponseStatus;
}

/**
 * Cast schema for the ReplayWebhookDeliveryResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const replayWebhookDeliveryResponse = core.cast.identity<ReplayWebhookDeliveryResponse>();

/**
 * Cast schema for mapping API responses to the ReplayWebhookDeliveryResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const replayWebhookDeliveryResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['deliveryId', 'endpointId', 'replayedAt', 'status']);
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
      replayedAt: raw['replayedAt'],
      status: raw['status'],
    };
  },
  ['deliveryId', 'endpointId', 'replayedAt', 'status'],
);

/**
 * Cast schema for mapping the ReplayWebhookDeliveryResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const replayWebhookDeliveryResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      deliveryId: raw['deliveryId'],
      endpointId: raw['endpointId'],
      replayedAt: raw['replayedAt'],
      status: raw['status'],
    };
  },
  ['deliveryId', 'endpointId', 'replayedAt', 'status'],
);

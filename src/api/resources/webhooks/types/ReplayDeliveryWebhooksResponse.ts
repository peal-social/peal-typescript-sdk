import * as core from '../../../../core';
import {
  ReplayWebhookDeliveryResponse,
  replayWebhookDeliveryResponse,
  replayWebhookDeliveryResponseRequest,
  replayWebhookDeliveryResponseResponse,
} from '../../../types/ReplayWebhookDeliveryResponse';

export interface ReplayDeliveryWebhooksResponse {
  /** Confirmation that a quarantined DLQ webhook delivery was queued for replay. */
  data: ReplayWebhookDeliveryResponse;
}

/**
 * Cast schema for the ReplayDeliveryWebhooksResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const replayDeliveryWebhooksResponse = core.cast.identity<ReplayDeliveryWebhooksResponse>();

/**
 * Cast schema for mapping API responses to the ReplayDeliveryWebhooksResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const replayDeliveryWebhooksResponseResponse = core.cast.object(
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
        raw['data'] == null
          ? raw['data']
          : replayWebhookDeliveryResponseResponse.parse(raw['data']),
    };
  },
  ['data'],
);

/**
 * Cast schema for mapping the ReplayDeliveryWebhooksResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const replayDeliveryWebhooksResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      data:
        raw['data'] == null ? raw['data'] : replayWebhookDeliveryResponseRequest.parse(raw['data']),
    };
  },
  ['data'],
);

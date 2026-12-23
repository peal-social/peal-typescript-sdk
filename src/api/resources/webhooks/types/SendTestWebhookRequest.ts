import * as core from '../../../../core';
import { SendTestWebhookRequest } from '../client/requests/SendTestWebhookRequest';

/**
 * Optional event type override when sending a synthetic test webhook ping.
 */
export type { SendTestWebhookRequest };

/**
 * Cast schema for the SendTestWebhookRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const sendTestWebhookRequest = core.cast.identity<SendTestWebhookRequest>();

/**
 * Cast schema for mapping API responses to the SendTestWebhookRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const sendTestWebhookRequestResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>(['eventType']);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras, eventType: raw['eventType'] };
}, []);

/**
 * Cast schema for mapping the SendTestWebhookRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const sendTestWebhookRequestRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return { eventType: raw['eventType'] };
}, []);

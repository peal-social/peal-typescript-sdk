import * as core from '../../core';

export const TestWebhookDeliveryResponseStatus = {
  Queued: 'queued',
  Delivered: 'delivered',
  Failed: 'failed',
} as const;

export type TestWebhookDeliveryResponseStatus =
  (typeof TestWebhookDeliveryResponseStatus)[keyof typeof TestWebhookDeliveryResponseStatus];

export const testWebhookDeliveryResponseStatus =
  core.cast.identity<TestWebhookDeliveryResponseStatus>();

import * as core from '../../core';

export const ReplayWebhookDeliveryResponseStatus = {
  Queued: 'queued',
} as const;

export type ReplayWebhookDeliveryResponseStatus =
  (typeof ReplayWebhookDeliveryResponseStatus)[keyof typeof ReplayWebhookDeliveryResponseStatus];

export const replayWebhookDeliveryResponseStatus =
  core.cast.identity<ReplayWebhookDeliveryResponseStatus>();

import * as core from '../../core';

export const RegisterWebhookEndpointInputEventsItem = {
  PostScheduled: 'post.scheduled',
  PostPublished: 'post.published',
  PostFailed: 'post.failed',
  PostUnconfirmed: 'post.unconfirmed',
  PostFinished: 'post.finished',
  ReviewBatchCreated: 'review.batch_created',
  ReviewDecisionRecorded: 'review.decision_recorded',
  SocialAccountConnected: 'social_account.connected',
  SocialAccountDisconnected: 'social_account.disconnected',
  SocialAccountReconnectRequired: 'social_account.reconnect_required',
  MediaReady: 'media.ready',
  AdChangeProposed: 'ad_change.proposed',
  AdChangeUpdated: 'ad_change.updated',
  AnalyticsSynced: 'analytics.synced',
} as const;

export type RegisterWebhookEndpointInputEventsItem =
  (typeof RegisterWebhookEndpointInputEventsItem)[keyof typeof RegisterWebhookEndpointInputEventsItem];

export const registerWebhookEndpointInputEventsItem =
  core.cast.identity<RegisterWebhookEndpointInputEventsItem>();

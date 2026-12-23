import * as core from '../../core';

export const RegisterWebhookEndpointInputEventsItem = {
  PostScheduled: 'post.scheduled',
  PostPublished: 'post.published',
  PostFailed: 'post.failed',
  PostUnconfirmed: 'post.unconfirmed',
  PostPartial: 'post.partial',
  PostFinished: 'post.finished',
  ReviewBatchCreated: 'review.batch_created',
  ReviewDecisionRecorded: 'review.decision_recorded',
  SocialAccountConnected: 'social_account.connected',
  SocialAccountDisconnected: 'social_account.disconnected',
  SocialAccountReconnectRequired: 'social_account.reconnect_required',
  ConnectionConnected: 'connection.connected',
  ConnectionRevoked: 'connection.revoked',
  ConnectionReauthRequired: 'connection.reauth_required',
  MediaReady: 'media.ready',
  AdChangeProposed: 'ad_change.proposed',
  AdChangeUpdated: 'ad_change.updated',
  AdChangeApproved: 'ad_change.approved',
  AdChangeVerified: 'ad_change.verified',
  AdChangeFailed: 'ad_change.failed',
  AdChangeRejected: 'ad_change.rejected',
  AdChangeRolledBack: 'ad_change.rolled_back',
  AnalyticsSynced: 'analytics.synced',
} as const;

export type RegisterWebhookEndpointInputEventsItem =
  (typeof RegisterWebhookEndpointInputEventsItem)[keyof typeof RegisterWebhookEndpointInputEventsItem];

export const registerWebhookEndpointInputEventsItem =
  core.cast.identity<RegisterWebhookEndpointInputEventsItem>();

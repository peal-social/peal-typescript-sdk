import * as core from '../../core';

export const TikTokDeliveryMode = {
  DirectPost: 'directPost',
  DraftInbox: 'draftInbox',
} as const;

export type TikTokDeliveryMode = (typeof TikTokDeliveryMode)[keyof typeof TikTokDeliveryMode];

export const tikTokDeliveryMode = core.cast.identity<TikTokDeliveryMode>();

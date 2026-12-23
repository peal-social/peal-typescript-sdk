import * as core from '../../core';
import { TikTokDeliveryMode, tikTokDeliveryMode } from './TikTokDeliveryMode';
import { TikTokPrivacyLevel, tikTokPrivacyLevel } from './TikTokPrivacyLevel';

/**
 * TikTok publishing options supporting both Direct Post and Draft/Inbox mode with required creator disclosures.
 */
export interface TikTokOptions {
  aiGenerated?: boolean;
  autoAddMusic?: boolean;
  brandContent?: boolean;
  brandOrganic?: boolean;
  commercialContent?: boolean;
  creatorInfoPreflightChecked?: boolean;
  /** `directPost` publishes directly to TikTok; `draftInbox` sends the video to the creator's TikTok inbox so they can attach trending audio or final edits natively. */
  deliveryMode?: TikTokDeliveryMode;
  disableComment?: boolean;
  disableDuet?: boolean;
  disableStitch?: boolean;
  photoCoverIndex?: number;
  photoTitle?: string;
  /** Target platform: `tiktok`. */
  platform?: unknown;
  /** TikTok visibility level chosen explicitly by the creator. */
  privacyLevel?: TikTokPrivacyLevel;
  videoCoverTimestampMs?: number;
}

/**
 * Cast schema for the TikTokOptions model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const tikTokOptions = core.cast.identity<TikTokOptions>();

/**
 * Cast schema for mapping API responses to the TikTokOptions application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const tikTokOptionsResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([
    'aiGenerated',
    'autoAddMusic',
    'brandContent',
    'brandOrganic',
    'commercialContent',
    'creatorInfoPreflightChecked',
    'deliveryMode',
    'disableComment',
    'disableDuet',
    'disableStitch',
    'photoCoverIndex',
    'photoTitle',
    'platform',
    'privacyLevel',
    'videoCoverTimestampMs',
  ]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return {
    ...__extras,
    aiGenerated: raw['aiGenerated'],
    autoAddMusic: raw['autoAddMusic'],
    brandContent: raw['brandContent'],
    brandOrganic: raw['brandOrganic'],
    commercialContent: raw['commercialContent'],
    creatorInfoPreflightChecked: raw['creatorInfoPreflightChecked'],
    deliveryMode: raw['deliveryMode'],
    disableComment: raw['disableComment'],
    disableDuet: raw['disableDuet'],
    disableStitch: raw['disableStitch'],
    photoCoverIndex: raw['photoCoverIndex'],
    photoTitle: raw['photoTitle'],
    platform: raw['platform'],
    privacyLevel: raw['privacyLevel'],
    videoCoverTimestampMs: raw['videoCoverTimestampMs'],
  };
}, []);

/**
 * Cast schema for mapping the TikTokOptions application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const tikTokOptionsRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {
    aiGenerated: raw['aiGenerated'],
    autoAddMusic: raw['autoAddMusic'],
    brandContent: raw['brandContent'],
    brandOrganic: raw['brandOrganic'],
    commercialContent: raw['commercialContent'],
    creatorInfoPreflightChecked: raw['creatorInfoPreflightChecked'],
    deliveryMode: raw['deliveryMode'],
    disableComment: raw['disableComment'],
    disableDuet: raw['disableDuet'],
    disableStitch: raw['disableStitch'],
    photoCoverIndex: raw['photoCoverIndex'],
    photoTitle: raw['photoTitle'],
    platform: raw['platform'],
    privacyLevel: raw['privacyLevel'],
    videoCoverTimestampMs: raw['videoCoverTimestampMs'],
  };
}, []);

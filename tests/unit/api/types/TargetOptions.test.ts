import { describe, it, expect } from 'vitest';
import {
  targetOptions,
  targetOptionsRequest,
  targetOptionsResponse,
} from '../../../../src/api/types/TargetOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TargetOptions', () => {
  it('accepts branch: LinkedInOptions', () => {
    const value = {
      disableReshare: true,
      documentTitle: 'test-value',
      linkDescription: 'test-value',
      linkTitle: 'test-value',
      linkUrl: 'test-value',
      mentions: [{ name: 'test-value', urn: 'test-value' }],
      platform: {},
      visibility: 'public',
    } as never;
    expect(() => targetOptionsResponse.parse(targetOptionsRequest.parse(value))).not.toThrow();
  });
  it('accepts branch: XOptions', () => {
    const value = {
      communityId: 'test-value',
      madeWithAi: true,
      paidPartnership: true,
      platform: {},
      replySettings: 'following',
      shareWithFollowers: true,
    } as never;
    expect(() => targetOptionsResponse.parse(targetOptionsRequest.parse(value))).not.toThrow();
  });
  it('accepts branch: InstagramOptions', () => {
    const value = {
      audioName: 'test-value',
      collaborators: ['test-value'],
      coverMediaId: 'test-value',
      format: 'feed',
      platform: {},
      shareToFeed: true,
      thumbOffsetMs: 0,
      trialReel: 'manual',
    } as never;
    expect(() => targetOptionsResponse.parse(targetOptionsRequest.parse(value))).not.toThrow();
  });
  it('accepts branch: FacebookOptions', () => {
    const value = { format: 'feed', platform: {}, videoTitle: 'test-value' } as never;
    expect(() => targetOptionsResponse.parse(targetOptionsRequest.parse(value))).not.toThrow();
  });
  it('accepts branch: TikTokOptions', () => {
    const value = {
      aiGenerated: true,
      autoAddMusic: true,
      brandContent: true,
      brandOrganic: true,
      commercialContent: true,
      creatorInfoPreflightChecked: true,
      deliveryMode: 'directPost',
      disableComment: true,
      disableDuet: true,
      disableStitch: true,
      photoCoverIndex: 0,
      photoTitle: 'test-value',
      platform: {},
      privacyLevel: 'PUBLIC_TO_EVERYONE',
      videoCoverTimestampMs: 0,
    } as never;
    expect(() => targetOptionsResponse.parse(targetOptionsRequest.parse(value))).not.toThrow();
  });
  it('accepts branch: YouTubeOptions', () => {
    const value = {
      categoryId: 'test-value',
      containsSyntheticMedia: true,
      defaultLanguage: 'test-value',
      embeddable: true,
      license: 'youtube',
      madeForKids: true,
      notifySubscribers: true,
      platform: {},
      privacy: 'public',
      publicStatsViewable: true,
      recordingDate: 'test-value',
      tags: ['test-value'],
      thumbnailMediaId: 'test-value',
      title: 'test-value',
    } as never;
    expect(() => targetOptionsResponse.parse(targetOptionsRequest.parse(value))).not.toThrow();
  });
  it('accepts branch: ThreadsOptions', () => {
    const value = {
      isGhostPost: true,
      isSpoilerMedia: true,
      linkAttachment: 'test-value',
      locationId: 'test-value',
      platform: {},
      replyControl: 'everyone',
      topicTag: 'test-value',
    } as never;
    expect(() => targetOptionsResponse.parse(targetOptionsRequest.parse(value))).not.toThrow();
  });
  it('accepts branch: BlueskyOptions', () => {
    const value = {
      contentLabel: 'sexual',
      disableQuotes: true,
      languages: ['test-value'],
      platform: {},
      replies: 'everyone',
      replyFollowers: true,
      replyFollowing: true,
      replyMentioned: true,
    } as never;
    expect(() => targetOptionsResponse.parse(targetOptionsRequest.parse(value))).not.toThrow();
  });
});

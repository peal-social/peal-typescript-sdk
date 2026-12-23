import { describe, it, expect } from 'vitest';
import {
  tikTokOptions,
  tikTokOptionsRequest,
  tikTokOptionsResponse,
} from '../../../../src/api/types/TikTokOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TikTokOptions', () => {
  it('round-trips fully populated', () => {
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
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit aiGenerated', () => {
    const value = {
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
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoAddMusic', () => {
    const value = {
      aiGenerated: true,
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
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit brandContent', () => {
    const value = {
      aiGenerated: true,
      autoAddMusic: true,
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
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit brandOrganic', () => {
    const value = {
      aiGenerated: true,
      autoAddMusic: true,
      brandContent: true,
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
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit commercialContent', () => {
    const value = {
      aiGenerated: true,
      autoAddMusic: true,
      brandContent: true,
      brandOrganic: true,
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
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit creatorInfoPreflightChecked', () => {
    const value = {
      aiGenerated: true,
      autoAddMusic: true,
      brandContent: true,
      brandOrganic: true,
      commercialContent: true,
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
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deliveryMode', () => {
    const value = {
      aiGenerated: true,
      autoAddMusic: true,
      brandContent: true,
      brandOrganic: true,
      commercialContent: true,
      creatorInfoPreflightChecked: true,
      disableComment: true,
      disableDuet: true,
      disableStitch: true,
      photoCoverIndex: 0,
      photoTitle: 'test-value',
      platform: {},
      privacyLevel: 'PUBLIC_TO_EVERYONE',
      videoCoverTimestampMs: 0,
    } as never;
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableComment', () => {
    const value = {
      aiGenerated: true,
      autoAddMusic: true,
      brandContent: true,
      brandOrganic: true,
      commercialContent: true,
      creatorInfoPreflightChecked: true,
      deliveryMode: 'directPost',
      disableDuet: true,
      disableStitch: true,
      photoCoverIndex: 0,
      photoTitle: 'test-value',
      platform: {},
      privacyLevel: 'PUBLIC_TO_EVERYONE',
      videoCoverTimestampMs: 0,
    } as never;
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableDuet', () => {
    const value = {
      aiGenerated: true,
      autoAddMusic: true,
      brandContent: true,
      brandOrganic: true,
      commercialContent: true,
      creatorInfoPreflightChecked: true,
      deliveryMode: 'directPost',
      disableComment: true,
      disableStitch: true,
      photoCoverIndex: 0,
      photoTitle: 'test-value',
      platform: {},
      privacyLevel: 'PUBLIC_TO_EVERYONE',
      videoCoverTimestampMs: 0,
    } as never;
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableStitch', () => {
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
      photoCoverIndex: 0,
      photoTitle: 'test-value',
      platform: {},
      privacyLevel: 'PUBLIC_TO_EVERYONE',
      videoCoverTimestampMs: 0,
    } as never;
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit photoCoverIndex', () => {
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
      photoTitle: 'test-value',
      platform: {},
      privacyLevel: 'PUBLIC_TO_EVERYONE',
      videoCoverTimestampMs: 0,
    } as never;
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit photoTitle', () => {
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
      platform: {},
      privacyLevel: 'PUBLIC_TO_EVERYONE',
      videoCoverTimestampMs: 0,
    } as never;
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platform', () => {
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
      privacyLevel: 'PUBLIC_TO_EVERYONE',
      videoCoverTimestampMs: 0,
    } as never;
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit privacyLevel', () => {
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
      videoCoverTimestampMs: 0,
    } as never;
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit videoCoverTimestampMs', () => {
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
    } as never;
    const wire = tikTokOptionsRequest.parse(value);
    const roundTripped = tikTokOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

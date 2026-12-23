import { describe, it, expect } from 'vitest';
import {
  instagramOptions,
  instagramOptionsRequest,
  instagramOptionsResponse,
} from '../../../../src/api/types/InstagramOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InstagramOptions', () => {
  it('round-trips fully populated', () => {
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
    const wire = instagramOptionsRequest.parse(value);
    const roundTripped = instagramOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioName', () => {
    const value = {
      collaborators: ['test-value'],
      coverMediaId: 'test-value',
      format: 'feed',
      platform: {},
      shareToFeed: true,
      thumbOffsetMs: 0,
      trialReel: 'manual',
    } as never;
    const wire = instagramOptionsRequest.parse(value);
    const roundTripped = instagramOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit collaborators', () => {
    const value = {
      audioName: 'test-value',
      coverMediaId: 'test-value',
      format: 'feed',
      platform: {},
      shareToFeed: true,
      thumbOffsetMs: 0,
      trialReel: 'manual',
    } as never;
    const wire = instagramOptionsRequest.parse(value);
    const roundTripped = instagramOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit coverMediaId', () => {
    const value = {
      audioName: 'test-value',
      collaborators: ['test-value'],
      format: 'feed',
      platform: {},
      shareToFeed: true,
      thumbOffsetMs: 0,
      trialReel: 'manual',
    } as never;
    const wire = instagramOptionsRequest.parse(value);
    const roundTripped = instagramOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit format', () => {
    const value = {
      audioName: 'test-value',
      collaborators: ['test-value'],
      coverMediaId: 'test-value',
      platform: {},
      shareToFeed: true,
      thumbOffsetMs: 0,
      trialReel: 'manual',
    } as never;
    const wire = instagramOptionsRequest.parse(value);
    const roundTripped = instagramOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platform', () => {
    const value = {
      audioName: 'test-value',
      collaborators: ['test-value'],
      coverMediaId: 'test-value',
      format: 'feed',
      shareToFeed: true,
      thumbOffsetMs: 0,
      trialReel: 'manual',
    } as never;
    const wire = instagramOptionsRequest.parse(value);
    const roundTripped = instagramOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit shareToFeed', () => {
    const value = {
      audioName: 'test-value',
      collaborators: ['test-value'],
      coverMediaId: 'test-value',
      format: 'feed',
      platform: {},
      thumbOffsetMs: 0,
      trialReel: 'manual',
    } as never;
    const wire = instagramOptionsRequest.parse(value);
    const roundTripped = instagramOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit thumbOffsetMs', () => {
    const value = {
      audioName: 'test-value',
      collaborators: ['test-value'],
      coverMediaId: 'test-value',
      format: 'feed',
      platform: {},
      shareToFeed: true,
      trialReel: 'manual',
    } as never;
    const wire = instagramOptionsRequest.parse(value);
    const roundTripped = instagramOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trialReel', () => {
    const value = {
      audioName: 'test-value',
      collaborators: ['test-value'],
      coverMediaId: 'test-value',
      format: 'feed',
      platform: {},
      shareToFeed: true,
      thumbOffsetMs: 0,
    } as never;
    const wire = instagramOptionsRequest.parse(value);
    const roundTripped = instagramOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

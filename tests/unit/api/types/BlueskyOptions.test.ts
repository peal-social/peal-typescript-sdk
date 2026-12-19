import { describe, it, expect } from 'vitest';
import {
  blueskyOptions,
  blueskyOptionsRequest,
  blueskyOptionsResponse,
} from '../../../../src/api/types/BlueskyOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BlueskyOptions', () => {
  it('round-trips fully populated', () => {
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
    const wire = blueskyOptionsRequest.parse(value);
    const roundTripped = blueskyOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentLabel', () => {
    const value = {
      disableQuotes: true,
      languages: ['test-value'],
      platform: {},
      replies: 'everyone',
      replyFollowers: true,
      replyFollowing: true,
      replyMentioned: true,
    } as never;
    const wire = blueskyOptionsRequest.parse(value);
    const roundTripped = blueskyOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableQuotes', () => {
    const value = {
      contentLabel: 'sexual',
      languages: ['test-value'],
      platform: {},
      replies: 'everyone',
      replyFollowers: true,
      replyFollowing: true,
      replyMentioned: true,
    } as never;
    const wire = blueskyOptionsRequest.parse(value);
    const roundTripped = blueskyOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languages', () => {
    const value = {
      contentLabel: 'sexual',
      disableQuotes: true,
      platform: {},
      replies: 'everyone',
      replyFollowers: true,
      replyFollowing: true,
      replyMentioned: true,
    } as never;
    const wire = blueskyOptionsRequest.parse(value);
    const roundTripped = blueskyOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platform', () => {
    const value = {
      contentLabel: 'sexual',
      disableQuotes: true,
      languages: ['test-value'],
      replies: 'everyone',
      replyFollowers: true,
      replyFollowing: true,
      replyMentioned: true,
    } as never;
    const wire = blueskyOptionsRequest.parse(value);
    const roundTripped = blueskyOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit replies', () => {
    const value = {
      contentLabel: 'sexual',
      disableQuotes: true,
      languages: ['test-value'],
      platform: {},
      replyFollowers: true,
      replyFollowing: true,
      replyMentioned: true,
    } as never;
    const wire = blueskyOptionsRequest.parse(value);
    const roundTripped = blueskyOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit replyFollowers', () => {
    const value = {
      contentLabel: 'sexual',
      disableQuotes: true,
      languages: ['test-value'],
      platform: {},
      replies: 'everyone',
      replyFollowing: true,
      replyMentioned: true,
    } as never;
    const wire = blueskyOptionsRequest.parse(value);
    const roundTripped = blueskyOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit replyFollowing', () => {
    const value = {
      contentLabel: 'sexual',
      disableQuotes: true,
      languages: ['test-value'],
      platform: {},
      replies: 'everyone',
      replyFollowers: true,
      replyMentioned: true,
    } as never;
    const wire = blueskyOptionsRequest.parse(value);
    const roundTripped = blueskyOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit replyMentioned', () => {
    const value = {
      contentLabel: 'sexual',
      disableQuotes: true,
      languages: ['test-value'],
      platform: {},
      replies: 'everyone',
      replyFollowers: true,
      replyFollowing: true,
    } as never;
    const wire = blueskyOptionsRequest.parse(value);
    const roundTripped = blueskyOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

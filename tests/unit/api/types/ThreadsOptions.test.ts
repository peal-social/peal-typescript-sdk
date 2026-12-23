import { describe, it, expect } from 'vitest';
import {
  threadsOptions,
  threadsOptionsRequest,
  threadsOptionsResponse,
} from '../../../../src/api/types/ThreadsOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ThreadsOptions', () => {
  it('round-trips fully populated', () => {
    const value = {
      isGhostPost: true,
      isSpoilerMedia: true,
      linkAttachment: 'test-value',
      locationId: 'test-value',
      platform: {},
      replyControl: 'everyone',
      topicTag: 'test-value',
    } as never;
    const wire = threadsOptionsRequest.parse(value);
    const roundTripped = threadsOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isGhostPost', () => {
    const value = {
      isSpoilerMedia: true,
      linkAttachment: 'test-value',
      locationId: 'test-value',
      platform: {},
      replyControl: 'everyone',
      topicTag: 'test-value',
    } as never;
    const wire = threadsOptionsRequest.parse(value);
    const roundTripped = threadsOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isSpoilerMedia', () => {
    const value = {
      isGhostPost: true,
      linkAttachment: 'test-value',
      locationId: 'test-value',
      platform: {},
      replyControl: 'everyone',
      topicTag: 'test-value',
    } as never;
    const wire = threadsOptionsRequest.parse(value);
    const roundTripped = threadsOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit linkAttachment', () => {
    const value = {
      isGhostPost: true,
      isSpoilerMedia: true,
      locationId: 'test-value',
      platform: {},
      replyControl: 'everyone',
      topicTag: 'test-value',
    } as never;
    const wire = threadsOptionsRequest.parse(value);
    const roundTripped = threadsOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit locationId', () => {
    const value = {
      isGhostPost: true,
      isSpoilerMedia: true,
      linkAttachment: 'test-value',
      platform: {},
      replyControl: 'everyone',
      topicTag: 'test-value',
    } as never;
    const wire = threadsOptionsRequest.parse(value);
    const roundTripped = threadsOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platform', () => {
    const value = {
      isGhostPost: true,
      isSpoilerMedia: true,
      linkAttachment: 'test-value',
      locationId: 'test-value',
      replyControl: 'everyone',
      topicTag: 'test-value',
    } as never;
    const wire = threadsOptionsRequest.parse(value);
    const roundTripped = threadsOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit replyControl', () => {
    const value = {
      isGhostPost: true,
      isSpoilerMedia: true,
      linkAttachment: 'test-value',
      locationId: 'test-value',
      platform: {},
      topicTag: 'test-value',
    } as never;
    const wire = threadsOptionsRequest.parse(value);
    const roundTripped = threadsOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit topicTag', () => {
    const value = {
      isGhostPost: true,
      isSpoilerMedia: true,
      linkAttachment: 'test-value',
      locationId: 'test-value',
      platform: {},
      replyControl: 'everyone',
    } as never;
    const wire = threadsOptionsRequest.parse(value);
    const roundTripped = threadsOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

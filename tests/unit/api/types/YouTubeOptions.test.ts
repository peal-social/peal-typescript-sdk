import { describe, it, expect } from 'vitest';
import {
  youTubeOptions,
  youTubeOptionsRequest,
  youTubeOptionsResponse,
} from '../../../../src/api/types/YouTubeOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('YouTubeOptions', () => {
  it('round-trips fully populated', () => {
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
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit categoryId', () => {
    const value = {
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
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit containsSyntheticMedia', () => {
    const value = {
      categoryId: 'test-value',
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
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit defaultLanguage', () => {
    const value = {
      categoryId: 'test-value',
      containsSyntheticMedia: true,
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
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit embeddable', () => {
    const value = {
      categoryId: 'test-value',
      containsSyntheticMedia: true,
      defaultLanguage: 'test-value',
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
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit license', () => {
    const value = {
      categoryId: 'test-value',
      containsSyntheticMedia: true,
      defaultLanguage: 'test-value',
      embeddable: true,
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
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit madeForKids', () => {
    const value = {
      categoryId: 'test-value',
      containsSyntheticMedia: true,
      defaultLanguage: 'test-value',
      embeddable: true,
      license: 'youtube',
      notifySubscribers: true,
      platform: {},
      privacy: 'public',
      publicStatsViewable: true,
      recordingDate: 'test-value',
      tags: ['test-value'],
      thumbnailMediaId: 'test-value',
      title: 'test-value',
    } as never;
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit notifySubscribers', () => {
    const value = {
      categoryId: 'test-value',
      containsSyntheticMedia: true,
      defaultLanguage: 'test-value',
      embeddable: true,
      license: 'youtube',
      madeForKids: true,
      platform: {},
      privacy: 'public',
      publicStatsViewable: true,
      recordingDate: 'test-value',
      tags: ['test-value'],
      thumbnailMediaId: 'test-value',
      title: 'test-value',
    } as never;
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platform', () => {
    const value = {
      categoryId: 'test-value',
      containsSyntheticMedia: true,
      defaultLanguage: 'test-value',
      embeddable: true,
      license: 'youtube',
      madeForKids: true,
      notifySubscribers: true,
      privacy: 'public',
      publicStatsViewable: true,
      recordingDate: 'test-value',
      tags: ['test-value'],
      thumbnailMediaId: 'test-value',
      title: 'test-value',
    } as never;
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit privacy', () => {
    const value = {
      categoryId: 'test-value',
      containsSyntheticMedia: true,
      defaultLanguage: 'test-value',
      embeddable: true,
      license: 'youtube',
      madeForKids: true,
      notifySubscribers: true,
      platform: {},
      publicStatsViewable: true,
      recordingDate: 'test-value',
      tags: ['test-value'],
      thumbnailMediaId: 'test-value',
      title: 'test-value',
    } as never;
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit publicStatsViewable', () => {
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
      recordingDate: 'test-value',
      tags: ['test-value'],
      thumbnailMediaId: 'test-value',
      title: 'test-value',
    } as never;
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit recordingDate', () => {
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
      tags: ['test-value'],
      thumbnailMediaId: 'test-value',
      title: 'test-value',
    } as never;
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tags', () => {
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
      thumbnailMediaId: 'test-value',
      title: 'test-value',
    } as never;
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit thumbnailMediaId', () => {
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
      title: 'test-value',
    } as never;
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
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
    } as never;
    const wire = youTubeOptionsRequest.parse(value);
    const roundTripped = youTubeOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

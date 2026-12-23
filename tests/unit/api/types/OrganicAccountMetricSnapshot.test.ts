import { describe, it, expect } from 'vitest';
import {
  organicAccountMetricSnapshot,
  organicAccountMetricSnapshotRequest,
  organicAccountMetricSnapshotResponse,
} from '../../../../src/api/types/OrganicAccountMetricSnapshot';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OrganicAccountMetricSnapshot', () => {
  it('round-trips fully populated', () => {
    const value = {
      connectionId: 'test-value',
      deltaSeq: 0,
      followersCount: 0,
      followersDelta: -9007199254740991,
      impressions: 0,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: 'test-value',
      profileViews: 0,
      reach: 0,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      websiteClicks: 0,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deltaSeq', () => {
    const value = {
      connectionId: 'test-value',
      followersCount: 0,
      followersDelta: -9007199254740991,
      impressions: 0,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: 'test-value',
      profileViews: 0,
      reach: 0,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      websiteClicks: 0,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null followersCount', () => {
    const value = {
      connectionId: 'test-value',
      deltaSeq: 0,
      followersCount: null,
      followersDelta: -9007199254740991,
      impressions: 0,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: 'test-value',
      profileViews: 0,
      reach: 0,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      websiteClicks: 0,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null followersDelta', () => {
    const value = {
      connectionId: 'test-value',
      deltaSeq: 0,
      followersCount: 0,
      followersDelta: null,
      impressions: 0,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: 'test-value',
      profileViews: 0,
      reach: 0,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      websiteClicks: 0,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null impressions', () => {
    const value = {
      connectionId: 'test-value',
      deltaSeq: 0,
      followersCount: 0,
      followersDelta: -9007199254740991,
      impressions: null,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: 'test-value',
      profileViews: 0,
      reach: 0,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      websiteClicks: 0,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null profileId', () => {
    const value = {
      connectionId: 'test-value',
      deltaSeq: 0,
      followersCount: 0,
      followersDelta: -9007199254740991,
      impressions: 0,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: null,
      profileViews: 0,
      reach: 0,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      websiteClicks: 0,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null profileViews', () => {
    const value = {
      connectionId: 'test-value',
      deltaSeq: 0,
      followersCount: 0,
      followersDelta: -9007199254740991,
      impressions: 0,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: 'test-value',
      profileViews: null,
      reach: 0,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      websiteClicks: 0,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null reach', () => {
    const value = {
      connectionId: 'test-value',
      deltaSeq: 0,
      followersCount: 0,
      followersDelta: -9007199254740991,
      impressions: 0,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: 'test-value',
      profileViews: 0,
      reach: null,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      websiteClicks: 0,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null views', () => {
    const value = {
      connectionId: 'test-value',
      deltaSeq: 0,
      followersCount: 0,
      followersDelta: -9007199254740991,
      impressions: 0,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: 'test-value',
      profileViews: 0,
      reach: 0,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: null,
      websiteClicks: 0,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null websiteClicks', () => {
    const value = {
      connectionId: 'test-value',
      deltaSeq: 0,
      followersCount: 0,
      followersDelta: -9007199254740991,
      impressions: 0,
      isFinalized: true,
      organizationId: 'test-value',
      platform: 'linkedin',
      profileId: 'test-value',
      profileViews: 0,
      reach: 0,
      scope: 'organic',
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      websiteClicks: null,
    } as never;
    const wire = organicAccountMetricSnapshotRequest.parse(value);
    const roundTripped = organicAccountMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

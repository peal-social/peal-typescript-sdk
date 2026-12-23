import { describe, it, expect } from 'vitest';
import {
  organicPostMetricSnapshot,
  organicPostMetricSnapshotRequest,
  organicPostMetricSnapshotResponse,
} from '../../../../src/api/types/OrganicPostMetricSnapshot';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OrganicPostMetricSnapshot', () => {
  it('round-trips fully populated', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null avgWatchTimeMs', () => {
    const value = {
      avgWatchTimeMs: null,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null clicks', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: null,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null comments', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: null,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null completionRate', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: null,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deltaSeq', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null impressions', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: null,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null likes', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: null,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null postId', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: null,
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null profileId', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: null,
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null quotes', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: null,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null reach', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: null,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null saves', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: null,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null shares', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: null,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null views', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: null,
      watchTimeMs: 0,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null watchTimeMs', () => {
    const value = {
      avgWatchTimeMs: 0,
      clicks: 0,
      comments: 0,
      completionRate: 0,
      connectionId: 'test-value',
      deltaSeq: 0,
      granularity: 'day',
      impressions: 0,
      isFinalized: true,
      likes: 0,
      organizationId: 'test-value',
      platform: 'linkedin',
      platformPostId: 'test-value',
      postId: 'test-value',
      profileId: 'test-value',
      quotes: 0,
      reach: 0,
      saves: 0,
      scope: 'organic',
      shares: 0,
      snapshotDate: 'test-value',
      syncedAt: 'test-value',
      views: 0,
      watchTimeMs: null,
    } as never;
    const wire = organicPostMetricSnapshotRequest.parse(value);
    const roundTripped = organicPostMetricSnapshotResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

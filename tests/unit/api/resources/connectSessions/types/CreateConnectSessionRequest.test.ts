import { describe, it, expect } from 'vitest';
import {
  createConnectSessionRequest,
  createConnectSessionRequestRequest,
  createConnectSessionRequestResponse,
} from '../../../../../../src/api/resources/connectSessions/types/CreateConnectSessionRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateConnectSessionRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      credentialsMode: 'managed_oauth',
      headless: true,
      platform: 'linkedin',
      profileId: 'test-value',
      redirectUrl: 'test-value',
      scopes: ['test-value'],
      ttlSeconds: 60,
    } as never;
    const wire = createConnectSessionRequestRequest.parse(value);
    const roundTripped = createConnectSessionRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit credentialsMode', () => {
    const value = {
      headless: true,
      platform: 'linkedin',
      profileId: 'test-value',
      redirectUrl: 'test-value',
      scopes: ['test-value'],
      ttlSeconds: 60,
    } as never;
    const wire = createConnectSessionRequestRequest.parse(value);
    const roundTripped = createConnectSessionRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit headless', () => {
    const value = {
      credentialsMode: 'managed_oauth',
      platform: 'linkedin',
      profileId: 'test-value',
      redirectUrl: 'test-value',
      scopes: ['test-value'],
      ttlSeconds: 60,
    } as never;
    const wire = createConnectSessionRequestRequest.parse(value);
    const roundTripped = createConnectSessionRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scopes', () => {
    const value = {
      credentialsMode: 'managed_oauth',
      headless: true,
      platform: 'linkedin',
      profileId: 'test-value',
      redirectUrl: 'test-value',
      ttlSeconds: 60,
    } as never;
    const wire = createConnectSessionRequestRequest.parse(value);
    const roundTripped = createConnectSessionRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ttlSeconds', () => {
    const value = {
      credentialsMode: 'managed_oauth',
      headless: true,
      platform: 'linkedin',
      profileId: 'test-value',
      redirectUrl: 'test-value',
      scopes: ['test-value'],
    } as never;
    const wire = createConnectSessionRequestRequest.parse(value);
    const roundTripped = createConnectSessionRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

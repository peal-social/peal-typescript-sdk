import { describe, it, expect } from 'vitest';
import {
  connectSocialAccountInput,
  connectSocialAccountInputRequest,
  connectSocialAccountInputResponse,
} from '../../../../src/api/types/ConnectSocialAccountInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConnectSocialAccountInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      displayName: 'test-value',
      externalAccountId: 'test-value',
      handle: 'test-value',
      loginKind: 'instagramLogin',
      platform: 'linkedin',
      profileId: 'test-value',
      socialAccountId: 'test-value',
      tokenExpiresAt: 'test-value',
      vaultRef: 'test-value',
      workspaceId: 'test-value',
    } as never;
    const wire = connectSocialAccountInputRequest.parse(value);
    const roundTripped = connectSocialAccountInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null loginKind', () => {
    const value = {
      displayName: 'test-value',
      externalAccountId: 'test-value',
      handle: 'test-value',
      loginKind: null,
      platform: 'linkedin',
      profileId: 'test-value',
      socialAccountId: 'test-value',
      tokenExpiresAt: 'test-value',
      vaultRef: 'test-value',
      workspaceId: 'test-value',
    } as never;
    const wire = connectSocialAccountInputRequest.parse(value);
    const roundTripped = connectSocialAccountInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit profileId', () => {
    const value = {
      displayName: 'test-value',
      externalAccountId: 'test-value',
      handle: 'test-value',
      loginKind: 'instagramLogin',
      platform: 'linkedin',
      socialAccountId: 'test-value',
      tokenExpiresAt: 'test-value',
      vaultRef: 'test-value',
      workspaceId: 'test-value',
    } as never;
    const wire = connectSocialAccountInputRequest.parse(value);
    const roundTripped = connectSocialAccountInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null tokenExpiresAt', () => {
    const value = {
      displayName: 'test-value',
      externalAccountId: 'test-value',
      handle: 'test-value',
      loginKind: 'instagramLogin',
      platform: 'linkedin',
      profileId: 'test-value',
      socialAccountId: 'test-value',
      tokenExpiresAt: null,
      vaultRef: 'test-value',
      workspaceId: 'test-value',
    } as never;
    const wire = connectSocialAccountInputRequest.parse(value);
    const roundTripped = connectSocialAccountInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  connectSocialAccountRequest,
  connectSocialAccountRequestRequest,
  connectSocialAccountRequestResponse,
} from '../../../../../../src/api/resources/connections/types/ConnectSocialAccountRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConnectSocialAccountRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      commandId: 'test-value',
      consistency: 'strong',
      input: {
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
      },
    } as never;
    const wire = connectSocialAccountRequestRequest.parse(value);
    const roundTripped = connectSocialAccountRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit commandId', () => {
    const value = {
      consistency: 'strong',
      input: {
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
      },
    } as never;
    const wire = connectSocialAccountRequestRequest.parse(value);
    const roundTripped = connectSocialAccountRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null commandId', () => {
    const value = {
      commandId: null,
      consistency: 'strong',
      input: {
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
      },
    } as never;
    const wire = connectSocialAccountRequestRequest.parse(value);
    const roundTripped = connectSocialAccountRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit consistency', () => {
    const value = {
      commandId: 'test-value',
      input: {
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
      },
    } as never;
    const wire = connectSocialAccountRequestRequest.parse(value);
    const roundTripped = connectSocialAccountRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null consistency', () => {
    const value = {
      commandId: 'test-value',
      consistency: null,
      input: {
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
      },
    } as never;
    const wire = connectSocialAccountRequestRequest.parse(value);
    const roundTripped = connectSocialAccountRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

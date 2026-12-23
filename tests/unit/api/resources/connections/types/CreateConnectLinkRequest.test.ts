import { describe, it, expect } from 'vitest';
import {
  createConnectLinkRequest,
  createConnectLinkRequestRequest,
  createConnectLinkRequestResponse,
} from '../../../../../../src/api/resources/connections/types/CreateConnectLinkRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateConnectLinkRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        allowedAdNetworks: ['meta'],
        allowedPlatforms: ['linkedin'],
        connectLinkId: 'test-value',
        expiresAt: 'test-value',
        label: 'test-value',
        maxUses: 1,
        tokenDigest: 'test-value',
        workspaceId: 'test-value',
      },
    } as never;
    const wire = createConnectLinkRequestRequest.parse(value);
    const roundTripped = createConnectLinkRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit commandId', () => {
    const value = {
      consistency: 'strong',
      input: {
        allowedAdNetworks: ['meta'],
        allowedPlatforms: ['linkedin'],
        connectLinkId: 'test-value',
        expiresAt: 'test-value',
        label: 'test-value',
        maxUses: 1,
        tokenDigest: 'test-value',
        workspaceId: 'test-value',
      },
    } as never;
    const wire = createConnectLinkRequestRequest.parse(value);
    const roundTripped = createConnectLinkRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null commandId', () => {
    const value = {
      commandId: null,
      consistency: 'strong',
      input: {
        allowedAdNetworks: ['meta'],
        allowedPlatforms: ['linkedin'],
        connectLinkId: 'test-value',
        expiresAt: 'test-value',
        label: 'test-value',
        maxUses: 1,
        tokenDigest: 'test-value',
        workspaceId: 'test-value',
      },
    } as never;
    const wire = createConnectLinkRequestRequest.parse(value);
    const roundTripped = createConnectLinkRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit consistency', () => {
    const value = {
      commandId: 'test-value',
      input: {
        allowedAdNetworks: ['meta'],
        allowedPlatforms: ['linkedin'],
        connectLinkId: 'test-value',
        expiresAt: 'test-value',
        label: 'test-value',
        maxUses: 1,
        tokenDigest: 'test-value',
        workspaceId: 'test-value',
      },
    } as never;
    const wire = createConnectLinkRequestRequest.parse(value);
    const roundTripped = createConnectLinkRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null consistency', () => {
    const value = {
      commandId: 'test-value',
      consistency: null,
      input: {
        allowedAdNetworks: ['meta'],
        allowedPlatforms: ['linkedin'],
        connectLinkId: 'test-value',
        expiresAt: 'test-value',
        label: 'test-value',
        maxUses: 1,
        tokenDigest: 'test-value',
        workspaceId: 'test-value',
      },
    } as never;
    const wire = createConnectLinkRequestRequest.parse(value);
    const roundTripped = createConnectLinkRequestResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  getAdsResponseProposalsValue,
  getAdsResponseProposalsValueRequest,
  getAdsResponseProposalsValueResponse,
} from '../../../../../../src/api/resources/ads/types/GetAdsResponseProposalsValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetAdsResponseProposalsValue', () => {
  it('round-trips fully populated', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      currentValue: 'test-value',
      estimatedDailySpendDeltaCents: -9007199254740991,
      field: 'test-value',
      kind: 'pauseCampaign',
      liveVerifiedValue: 'test-value',
      network: 'meta',
      previousValueSnapshot: 'test-value',
      proposedDailyBudgetCents: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit approvedBy', () => {
    const value = {
      adAccountId: 'test-value',
      currentValue: 'test-value',
      estimatedDailySpendDeltaCents: -9007199254740991,
      field: 'test-value',
      kind: 'pauseCampaign',
      liveVerifiedValue: 'test-value',
      network: 'meta',
      previousValueSnapshot: 'test-value',
      proposedDailyBudgetCents: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null approvedBy', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: null,
      currentValue: 'test-value',
      estimatedDailySpendDeltaCents: -9007199254740991,
      field: 'test-value',
      kind: 'pauseCampaign',
      liveVerifiedValue: 'test-value',
      network: 'meta',
      previousValueSnapshot: 'test-value',
      proposedDailyBudgetCents: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit estimatedDailySpendDeltaCents', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      currentValue: 'test-value',
      field: 'test-value',
      kind: 'pauseCampaign',
      liveVerifiedValue: 'test-value',
      network: 'meta',
      previousValueSnapshot: 'test-value',
      proposedDailyBudgetCents: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit liveVerifiedValue', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      currentValue: 'test-value',
      estimatedDailySpendDeltaCents: -9007199254740991,
      field: 'test-value',
      kind: 'pauseCampaign',
      network: 'meta',
      previousValueSnapshot: 'test-value',
      proposedDailyBudgetCents: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null liveVerifiedValue', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      currentValue: 'test-value',
      estimatedDailySpendDeltaCents: -9007199254740991,
      field: 'test-value',
      kind: 'pauseCampaign',
      liveVerifiedValue: null,
      network: 'meta',
      previousValueSnapshot: 'test-value',
      proposedDailyBudgetCents: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previousValueSnapshot', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      currentValue: 'test-value',
      estimatedDailySpendDeltaCents: -9007199254740991,
      field: 'test-value',
      kind: 'pauseCampaign',
      liveVerifiedValue: 'test-value',
      network: 'meta',
      proposedDailyBudgetCents: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null previousValueSnapshot', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      currentValue: 'test-value',
      estimatedDailySpendDeltaCents: -9007199254740991,
      field: 'test-value',
      kind: 'pauseCampaign',
      liveVerifiedValue: 'test-value',
      network: 'meta',
      previousValueSnapshot: null,
      proposedDailyBudgetCents: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit proposedDailyBudgetCents', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      currentValue: 'test-value',
      estimatedDailySpendDeltaCents: -9007199254740991,
      field: 'test-value',
      kind: 'pauseCampaign',
      liveVerifiedValue: 'test-value',
      network: 'meta',
      previousValueSnapshot: 'test-value',
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targetRef', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      currentValue: 'test-value',
      estimatedDailySpendDeltaCents: -9007199254740991,
      field: 'test-value',
      kind: 'pauseCampaign',
      liveVerifiedValue: 'test-value',
      network: 'meta',
      previousValueSnapshot: 'test-value',
      proposedDailyBudgetCents: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
    } as never;
    const wire = getAdsResponseProposalsValueRequest.parse(value);
    const roundTripped = getAdsResponseProposalsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  adChangeSheet,
  adChangeSheetRequest,
  adChangeSheetResponse,
} from '../../../../src/api/types/AdChangeSheet';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AdChangeSheet', () => {
  it('round-trips fully populated', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      budgetDeltaPct: 1,
      createdAt: 'test-value',
      currency: 'test-value',
      currentValue: 'test-value',
      field: 'test-value',
      id: 'test-value',
      kind: 'pauseCampaign',
      learningPhaseWarning: true,
      network: 'meta',
      proposedBy: 'test-value',
      proposedByKind: 'member',
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = adChangeSheetRequest.parse(value);
    const roundTripped = adChangeSheetResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null approvedBy', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: null,
      budgetDeltaPct: 1,
      createdAt: 'test-value',
      currency: 'test-value',
      currentValue: 'test-value',
      field: 'test-value',
      id: 'test-value',
      kind: 'pauseCampaign',
      learningPhaseWarning: true,
      network: 'meta',
      proposedBy: 'test-value',
      proposedByKind: 'member',
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = adChangeSheetRequest.parse(value);
    const roundTripped = adChangeSheetResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null budgetDeltaPct', () => {
    const value = {
      adAccountId: 'test-value',
      approvedBy: 'test-value',
      budgetDeltaPct: null,
      createdAt: 'test-value',
      currency: 'test-value',
      currentValue: 'test-value',
      field: 'test-value',
      id: 'test-value',
      kind: 'pauseCampaign',
      learningPhaseWarning: true,
      network: 'meta',
      proposedBy: 'test-value',
      proposedByKind: 'member',
      proposedValue: 'test-value',
      rationale: 'test-value',
      status: 'pendingApproval',
      targetRef: 'test-value',
    } as never;
    const wire = adChangeSheetRequest.parse(value);
    const roundTripped = adChangeSheetResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

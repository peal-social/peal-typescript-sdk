import { describe, it, expect } from 'vitest';
import {
  markMediaReadyInput,
  markMediaReadyInputRequest,
  markMediaReadyInputResponse,
} from '../../../../src/api/types/MarkMediaReadyInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MarkMediaReadyInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      byteSize: 0,
      durationMs: 0,
      height: 0,
      mediaId: 'test-value',
      sha256: 'test-value',
      width: 0,
      workspaceId: 'test-value',
    } as never;
    const wire = markMediaReadyInputRequest.parse(value);
    const roundTripped = markMediaReadyInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null durationMs', () => {
    const value = {
      byteSize: 0,
      durationMs: null,
      height: 0,
      mediaId: 'test-value',
      sha256: 'test-value',
      width: 0,
      workspaceId: 'test-value',
    } as never;
    const wire = markMediaReadyInputRequest.parse(value);
    const roundTripped = markMediaReadyInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null height', () => {
    const value = {
      byteSize: 0,
      durationMs: 0,
      height: null,
      mediaId: 'test-value',
      sha256: 'test-value',
      width: 0,
      workspaceId: 'test-value',
    } as never;
    const wire = markMediaReadyInputRequest.parse(value);
    const roundTripped = markMediaReadyInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null width', () => {
    const value = {
      byteSize: 0,
      durationMs: 0,
      height: 0,
      mediaId: 'test-value',
      sha256: 'test-value',
      width: null,
      workspaceId: 'test-value',
    } as never;
    const wire = markMediaReadyInputRequest.parse(value);
    const roundTripped = markMediaReadyInputResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

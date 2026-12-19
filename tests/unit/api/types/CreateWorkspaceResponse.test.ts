import { describe, it, expect } from 'vitest';
import {
  createWorkspaceResponse,
  createWorkspaceResponseRequest,
  createWorkspaceResponseResponse,
} from '../../../../src/api/types/CreateWorkspaceResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateWorkspaceResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { workspaceId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    } as never;
    const wire = createWorkspaceResponseRequest.parse(value);
    const roundTripped = createWorkspaceResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sig', () => {
    const value = {
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { workspaceId: 'test-value' },
      stream: 'test-value',
      version: 1,
    } as never;
    const wire = createWorkspaceResponseRequest.parse(value);
    const roundTripped = createWorkspaceResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null sig', () => {
    const value = {
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { workspaceId: 'test-value' },
      sig: null,
      stream: 'test-value',
      version: 1,
    } as never;
    const wire = createWorkspaceResponseRequest.parse(value);
    const roundTripped = createWorkspaceResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

import { describe, it, expect } from 'vitest';
import {
  getSlotsQueuesResponse,
  getSlotsQueuesResponseRequest,
  getSlotsQueuesResponseResponse,
} from '../../../../../../src/api/resources/queues/types/GetSlotsQueuesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetSlotsQueuesResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      slots: [{ dayOfWeek: 0, time: { hour: 0, minute: 0 } }],
      timeZone: 'test-value',
    } as never;
    const wire = getSlotsQueuesResponseRequest.parse(value);
    const roundTripped = getSlotsQueuesResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null timeZone', () => {
    const value = {
      slots: [{ dayOfWeek: 0, time: { hour: 0, minute: 0 } }],
      timeZone: null,
    } as never;
    const wire = getSlotsQueuesResponseRequest.parse(value);
    const roundTripped = getSlotsQueuesResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

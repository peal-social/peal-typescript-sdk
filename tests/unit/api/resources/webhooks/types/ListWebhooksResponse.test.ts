import { describe, it, expect } from 'vitest';
import {
  listWebhooksResponse,
  listWebhooksResponseRequest,
  listWebhooksResponseResponse,
} from '../../../../../../src/api/resources/webhooks/types/ListWebhooksResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListWebhooksResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      endpoints: { key: { createdAt: 'test-value', events: ['test-value'], url: 'test-value' } },
    } as never;
    const wire = listWebhooksResponseRequest.parse(value);
    const roundTripped = listWebhooksResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

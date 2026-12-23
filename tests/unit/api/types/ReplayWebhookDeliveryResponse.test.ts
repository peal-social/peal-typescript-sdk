import { describe, it, expect } from 'vitest';
import {
  replayWebhookDeliveryResponse,
  replayWebhookDeliveryResponseRequest,
  replayWebhookDeliveryResponseResponse,
} from '../../../../src/api/types/ReplayWebhookDeliveryResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReplayWebhookDeliveryResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      deliveryId: 'test-value',
      endpointId: 'test-value',
      replayedAt: 'test-value',
      status: 'queued',
    } as never;
    const wire = replayWebhookDeliveryResponseRequest.parse(value);
    const roundTripped = replayWebhookDeliveryResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

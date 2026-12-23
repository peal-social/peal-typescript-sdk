import { describe, it, expect } from 'vitest';
import {
  sendTestWebhooksResponse,
  sendTestWebhooksResponseRequest,
  sendTestWebhooksResponseResponse,
} from '../../../../../../src/api/resources/webhooks/types/SendTestWebhooksResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendTestWebhooksResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: {
        deliveryId: 'test-value',
        endpointId: 'test-value',
        eventType: 'test-value',
        status: 'queued',
        statusCode: -9007199254740991,
      },
    } as never;
    const wire = sendTestWebhooksResponseRequest.parse(value);
    const roundTripped = sendTestWebhooksResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

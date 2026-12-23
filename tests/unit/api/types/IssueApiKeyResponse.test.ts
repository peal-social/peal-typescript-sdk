import { describe, it, expect } from 'vitest';
import {
  issueApiKeyResponse,
  issueApiKeyResponseRequest,
  issueApiKeyResponseResponse,
} from '../../../../src/api/types/IssueApiKeyResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('IssueApiKeyResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { apiKeyId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    } as never;
    const wire = issueApiKeyResponseRequest.parse(value);
    const roundTripped = issueApiKeyResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sig', () => {
    const value = {
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { apiKeyId: 'test-value' },
      stream: 'test-value',
      version: 1,
    } as never;
    const wire = issueApiKeyResponseRequest.parse(value);
    const roundTripped = issueApiKeyResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null sig', () => {
    const value = {
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { apiKeyId: 'test-value' },
      sig: null,
      stream: 'test-value',
      version: 1,
    } as never;
    const wire = issueApiKeyResponseRequest.parse(value);
    const roundTripped = issueApiKeyResponseResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

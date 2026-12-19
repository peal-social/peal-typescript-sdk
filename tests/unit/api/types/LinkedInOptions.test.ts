import { describe, it, expect } from 'vitest';
import {
  linkedInOptions,
  linkedInOptionsRequest,
  linkedInOptionsResponse,
} from '../../../../src/api/types/LinkedInOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LinkedInOptions', () => {
  it('round-trips fully populated', () => {
    const value = {
      disableReshare: true,
      documentTitle: 'test-value',
      linkDescription: 'test-value',
      linkTitle: 'test-value',
      linkUrl: 'test-value',
      mentions: [{ name: 'test-value', urn: 'test-value' }],
      platform: {},
      visibility: 'public',
    } as never;
    const wire = linkedInOptionsRequest.parse(value);
    const roundTripped = linkedInOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableReshare', () => {
    const value = {
      documentTitle: 'test-value',
      linkDescription: 'test-value',
      linkTitle: 'test-value',
      linkUrl: 'test-value',
      mentions: [{ name: 'test-value', urn: 'test-value' }],
      platform: {},
      visibility: 'public',
    } as never;
    const wire = linkedInOptionsRequest.parse(value);
    const roundTripped = linkedInOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit documentTitle', () => {
    const value = {
      disableReshare: true,
      linkDescription: 'test-value',
      linkTitle: 'test-value',
      linkUrl: 'test-value',
      mentions: [{ name: 'test-value', urn: 'test-value' }],
      platform: {},
      visibility: 'public',
    } as never;
    const wire = linkedInOptionsRequest.parse(value);
    const roundTripped = linkedInOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit linkDescription', () => {
    const value = {
      disableReshare: true,
      documentTitle: 'test-value',
      linkTitle: 'test-value',
      linkUrl: 'test-value',
      mentions: [{ name: 'test-value', urn: 'test-value' }],
      platform: {},
      visibility: 'public',
    } as never;
    const wire = linkedInOptionsRequest.parse(value);
    const roundTripped = linkedInOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit linkTitle', () => {
    const value = {
      disableReshare: true,
      documentTitle: 'test-value',
      linkDescription: 'test-value',
      linkUrl: 'test-value',
      mentions: [{ name: 'test-value', urn: 'test-value' }],
      platform: {},
      visibility: 'public',
    } as never;
    const wire = linkedInOptionsRequest.parse(value);
    const roundTripped = linkedInOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit linkUrl', () => {
    const value = {
      disableReshare: true,
      documentTitle: 'test-value',
      linkDescription: 'test-value',
      linkTitle: 'test-value',
      mentions: [{ name: 'test-value', urn: 'test-value' }],
      platform: {},
      visibility: 'public',
    } as never;
    const wire = linkedInOptionsRequest.parse(value);
    const roundTripped = linkedInOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mentions', () => {
    const value = {
      disableReshare: true,
      documentTitle: 'test-value',
      linkDescription: 'test-value',
      linkTitle: 'test-value',
      linkUrl: 'test-value',
      platform: {},
      visibility: 'public',
    } as never;
    const wire = linkedInOptionsRequest.parse(value);
    const roundTripped = linkedInOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platform', () => {
    const value = {
      disableReshare: true,
      documentTitle: 'test-value',
      linkDescription: 'test-value',
      linkTitle: 'test-value',
      linkUrl: 'test-value',
      mentions: [{ name: 'test-value', urn: 'test-value' }],
      visibility: 'public',
    } as never;
    const wire = linkedInOptionsRequest.parse(value);
    const roundTripped = linkedInOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit visibility', () => {
    const value = {
      disableReshare: true,
      documentTitle: 'test-value',
      linkDescription: 'test-value',
      linkTitle: 'test-value',
      linkUrl: 'test-value',
      mentions: [{ name: 'test-value', urn: 'test-value' }],
      platform: {},
    } as never;
    const wire = linkedInOptionsRequest.parse(value);
    const roundTripped = linkedInOptionsResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

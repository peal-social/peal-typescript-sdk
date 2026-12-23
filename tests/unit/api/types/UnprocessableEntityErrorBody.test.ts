import { describe, it, expect } from 'vitest';
import {
  unprocessableEntityErrorBody,
  unprocessableEntityErrorBodyRequest,
  unprocessableEntityErrorBodyResponse,
} from '../../../../src/api/types/UnprocessableEntityErrorBody';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UnprocessableEntityErrorBody', () => {
  it('accepts branch: PostNotFoundEncoded', () => {
    const value = { _tag: 'PostNotFound' } as never;
    expect(() =>
      unprocessableEntityErrorBodyResponse.parse(unprocessableEntityErrorBodyRequest.parse(value)),
    ).not.toThrow();
  });
  it('accepts branch: PostNotEditableEncoded', () => {
    const value = { _tag: 'PostNotEditable' } as never;
    expect(() =>
      unprocessableEntityErrorBodyResponse.parse(unprocessableEntityErrorBodyRequest.parse(value)),
    ).not.toThrow();
  });
  it('accepts branch: EmptyPostPartsEncoded', () => {
    const value = { _tag: 'EmptyPostParts' } as never;
    expect(() =>
      unprocessableEntityErrorBodyResponse.parse(unprocessableEntityErrorBodyRequest.parse(value)),
    ).not.toThrow();
  });
  it('accepts branch: EmptyPostTargetsEncoded', () => {
    const value = { _tag: 'EmptyPostTargets' } as never;
    expect(() =>
      unprocessableEntityErrorBodyResponse.parse(unprocessableEntityErrorBodyRequest.parse(value)),
    ).not.toThrow();
  });
  it('accepts branch: ConsistencyTimeoutEncoded', () => {
    const value = {
      _tag: 'ConsistencyTimeout',
      view: 'test-value',
      key: 'test-value',
      stream: 'test-value',
      version: 1,
    } as never;
    expect(() =>
      unprocessableEntityErrorBodyResponse.parse(unprocessableEntityErrorBodyRequest.parse(value)),
    ).not.toThrow();
  });
  it('accepts branch: CommandIdReusedEncoded', () => {
    const value = { commandId: 'test-value', _tag: 'CommandIdReused' } as never;
    expect(() =>
      unprocessableEntityErrorBodyResponse.parse(unprocessableEntityErrorBodyRequest.parse(value)),
    ).not.toThrow();
  });
});

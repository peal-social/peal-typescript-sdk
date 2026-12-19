import { describe, it, expect } from 'vitest';
import {
  getFernRootResponsePostsValue,
  getFernRootResponsePostsValueRequest,
  getFernRootResponsePostsValueResponse,
} from '../../../../src/api/types/GetFernRootResponsePostsValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetFernRootResponsePostsValue', () => {
  it('round-trips fully populated', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
      previewText: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
        },
      ],
      timeZone: 'test-value',
    } as never;
    const wire = getFernRootResponsePostsValueRequest.parse(value);
    const roundTripped = getFernRootResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parts', () => {
    const value = {
      partCount: -9007199254740991,
      previewText: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
        },
      ],
      timeZone: 'test-value',
    } as never;
    const wire = getFernRootResponsePostsValueRequest.parse(value);
    const roundTripped = getFernRootResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null scheduledAt', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
      previewText: 'test-value',
      scheduledAt: null,
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
        },
      ],
      timeZone: 'test-value',
    } as never;
    const wire = getFernRootResponsePostsValueRequest.parse(value);
    const roundTripped = getFernRootResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targets', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
      previewText: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      timeZone: 'test-value',
    } as never;
    const wire = getFernRootResponsePostsValueRequest.parse(value);
    const roundTripped = getFernRootResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timeZone', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
      previewText: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
        },
      ],
    } as never;
    const wire = getFernRootResponsePostsValueRequest.parse(value);
    const roundTripped = getFernRootResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null timeZone', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
      previewText: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
        },
      ],
      timeZone: null,
    } as never;
    const wire = getFernRootResponsePostsValueRequest.parse(value);
    const roundTripped = getFernRootResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

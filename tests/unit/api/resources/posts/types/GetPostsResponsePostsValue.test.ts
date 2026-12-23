import { describe, it, expect } from 'vitest';
import {
  getPostsResponsePostsValue,
  getPostsResponsePostsValueRequest,
  getPostsResponsePostsValueResponse,
} from '../../../../../../src/api/resources/posts/types/GetPostsResponsePostsValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetPostsResponsePostsValue', () => {
  it('round-trips fully populated', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      previewText: 'test-value',
      publishedAt: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
          status: 'pending',
        },
      ],
      timeZone: 'test-value',
      title: 'test-value',
    } as never;
    const wire = getPostsResponsePostsValueRequest.parse(value);
    const roundTripped = getPostsResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parts', () => {
    const value = {
      partCount: -9007199254740991,
      previewText: 'test-value',
      publishedAt: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
          status: 'pending',
        },
      ],
      timeZone: 'test-value',
      title: 'test-value',
    } as never;
    const wire = getPostsResponsePostsValueRequest.parse(value);
    const roundTripped = getPostsResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit publishedAt', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      previewText: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
          status: 'pending',
        },
      ],
      timeZone: 'test-value',
      title: 'test-value',
    } as never;
    const wire = getPostsResponsePostsValueRequest.parse(value);
    const roundTripped = getPostsResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null publishedAt', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      previewText: 'test-value',
      publishedAt: null,
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
          status: 'pending',
        },
      ],
      timeZone: 'test-value',
      title: 'test-value',
    } as never;
    const wire = getPostsResponsePostsValueRequest.parse(value);
    const roundTripped = getPostsResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null scheduledAt', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      previewText: 'test-value',
      publishedAt: 'test-value',
      scheduledAt: null,
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
          status: 'pending',
        },
      ],
      timeZone: 'test-value',
      title: 'test-value',
    } as never;
    const wire = getPostsResponsePostsValueRequest.parse(value);
    const roundTripped = getPostsResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targets', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      previewText: 'test-value',
      publishedAt: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      timeZone: 'test-value',
      title: 'test-value',
    } as never;
    const wire = getPostsResponsePostsValueRequest.parse(value);
    const roundTripped = getPostsResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timeZone', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      previewText: 'test-value',
      publishedAt: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
          status: 'pending',
        },
      ],
      title: 'test-value',
    } as never;
    const wire = getPostsResponsePostsValueRequest.parse(value);
    const roundTripped = getPostsResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips null timeZone', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      previewText: 'test-value',
      publishedAt: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
          status: 'pending',
        },
      ],
      timeZone: null,
      title: 'test-value',
    } as never;
    const wire = getPostsResponsePostsValueRequest.parse(value);
    const roundTripped = getPostsResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = {
      partCount: -9007199254740991,
      parts: [
        { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
      ],
      previewText: 'test-value',
      publishedAt: 'test-value',
      scheduledAt: 'test-value',
      status: 'draft',
      targetCount: -9007199254740991,
      targets: [
        {
          firstComment: 'test-value',
          options: {
            disableReshare: true,
            documentTitle: 'test-value',
            linkDescription: 'test-value',
            linkTitle: 'test-value',
            linkUrl: 'test-value',
            platform: {},
          },
          overrideParts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          platform: 'linkedin',
          socialAccountId: 'test-value',
          targetId: 'test-value',
          status: 'pending',
        },
      ],
      timeZone: 'test-value',
    } as never;
    const wire = getPostsResponsePostsValueRequest.parse(value);
    const roundTripped = getPostsResponsePostsValueResponse.parse(wire);
    expect(roundTripped).toEqual(value);
  });
});

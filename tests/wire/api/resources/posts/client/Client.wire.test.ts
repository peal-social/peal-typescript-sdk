import { describe, it, expect, vi, afterEach } from 'vitest';
import { PostsClient } from '../../../../../../src/api/resources/posts/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnauthorizedError } from '../../../../../../src/api/errors/UnauthorizedError';
import { BadRequestError } from '../../../../../../src/api/errors/BadRequestError';

const baseUrl = 'https://wire-test.example.com';

describe('PostsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('cancel sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: {},
            sig: 'test-value',
            stream: 'test-value',
            version: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.cancel({
      commandId: 'test-value',
      consistency: 'strong',
      input: { postId: 'test-value', workspaceId: 'test-value' },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      commandId: 'test-value',
      consistency: 'strong',
      input: { postId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('cancel decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.cancel({
        commandId: 'test-value',
        consistency: 'strong',
        input: { postId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: { postId: 'test-value' },
            sig: 'test-value',
            stream: 'test-value',
            version: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.create({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        idempotencyKey: 'test-value',
        parts: [
          { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
        ],
        postId: 'test-value',
        targets: [
          {
            firstComment: 'test-value',
            platform: 'linkedin',
            socialAccountId: 'test-value',
            targetId: 'test-value',
          },
        ],
        title: 'test-value',
        workspaceId: 'test-value',
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        idempotencyKey: 'test-value',
        parts: [
          { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
        ],
        postId: 'test-value',
        targets: [
          {
            firstComment: 'test-value',
            platform: 'linkedin',
            socialAccountId: 'test-value',
            targetId: 'test-value',
          },
        ],
        title: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { postId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('create decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.create({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          idempotencyKey: 'test-value',
          parts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          postId: 'test-value',
          targets: [
            {
              firstComment: 'test-value',
              platform: 'linkedin',
              socialAccountId: 'test-value',
              targetId: 'test-value',
            },
          ],
          title: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('retryTarget sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: { postId: 'test-value', status: 'queued', targetId: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.retryTarget({ postId: 'test-value', targetId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: { postId: 'test-value', status: 'queued', targetId: 'test-value' },
    });
  });

  it('retryTarget decodes a 400 response as BadRequestError', async () => {
    const errorWireBody = {
      _tag: 'ApiBadRequestError',
      error: {
        code: 'INVALID_REQUEST',
        hint: 'test-value',
        message: 'test-value',
        retryable: true,
      },
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.retryTarget({ postId: 'test-value', targetId: 'test-value' }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.retryTarget({ postId: 'test-value', targetId: 'test-value' }),
    ).rejects.toMatchObject({
      body: {
        _tag: 'ApiBadRequestError',
        error: {
          code: 'INVALID_REQUEST',
          hint: 'test-value',
          message: 'test-value',
          retryable: true,
        },
      },
    });
  });

  it('validate sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              issues: [
                {
                  code: 'test-value',
                  message: 'test-value',
                  partIndex: -9007199254740991,
                  platform: 'linkedin',
                  targetId: 'test-value',
                },
              ],
              valid: true,
              warnings: [
                {
                  code: 'test-value',
                  message: 'test-value',
                  partIndex: -9007199254740991,
                  platform: 'linkedin',
                  targetId: 'test-value',
                },
              ],
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.validate({
      parts: [
        {
          media: [
            {
              altText: 'test-value',
              byteSize: 9007199254740991,
              contentType: 'image/gif',
              durationMs: 0,
              height: 9007199254740991,
              width: 9007199254740991,
            },
          ],
          text: 'test-value',
        },
      ],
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
          platform: 'linkedin',
          targetId: 'test-value',
        },
      ],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      parts: [
        {
          media: [
            {
              altText: 'test-value',
              byteSize: 9007199254740991,
              contentType: 'image/gif',
              durationMs: 0,
              height: 9007199254740991,
              width: 9007199254740991,
            },
          ],
          text: 'test-value',
        },
      ],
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
          platform: 'linkedin',
          targetId: 'test-value',
        },
      ],
    });
    expect(result).toEqual({
      data: {
        issues: [
          {
            code: 'test-value',
            message: 'test-value',
            partIndex: -9007199254740991,
            platform: 'linkedin',
            targetId: 'test-value',
          },
        ],
        valid: true,
        warnings: [
          {
            code: 'test-value',
            message: 'test-value',
            partIndex: -9007199254740991,
            platform: 'linkedin',
            targetId: 'test-value',
          },
        ],
      },
    });
  });

  it('validate decodes a 400 response as BadRequestError', async () => {
    const errorWireBody = {
      _tag: 'ApiBadRequestError',
      error: {
        code: 'INVALID_REQUEST',
        hint: 'test-value',
        message: 'test-value',
        retryable: true,
      },
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.validate({
        parts: [
          {
            media: [
              {
                altText: 'test-value',
                byteSize: 9007199254740991,
                contentType: 'image/gif',
                durationMs: 0,
                height: 9007199254740991,
                width: 9007199254740991,
              },
            ],
            text: 'test-value',
          },
        ],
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
            platform: 'linkedin',
            targetId: 'test-value',
          },
        ],
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.validate({
        parts: [
          {
            media: [
              {
                altText: 'test-value',
                byteSize: 9007199254740991,
                contentType: 'image/gif',
                durationMs: 0,
                height: 9007199254740991,
                width: 9007199254740991,
              },
            ],
            text: 'test-value',
          },
        ],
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
            platform: 'linkedin',
            targetId: 'test-value',
          },
        ],
      }),
    ).rejects.toMatchObject({
      body: {
        _tag: 'ApiBadRequestError',
        error: {
          code: 'INVALID_REQUEST',
          hint: 'test-value',
          message: 'test-value',
          retryable: true,
        },
      },
    });
  });

  it('review sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: {},
            sig: 'test-value',
            stream: 'test-value',
            version: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.review({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        comment: 'test-value',
        decision: 'approved',
        postId: 'test-value',
        reviewerName: 'test-value',
        workspaceId: 'test-value',
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        comment: 'test-value',
        decision: 'approved',
        postId: 'test-value',
        reviewerName: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('review decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.review({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          comment: 'test-value',
          decision: 'approved',
          postId: 'test-value',
          reviewerName: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('schedule sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: {},
            sig: 'test-value',
            stream: 'test-value',
            version: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.schedule({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        postId: 'test-value',
        scheduledAt: 'test-value',
        timeZone: 'test-value',
        workspaceId: 'test-value',
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        postId: 'test-value',
        scheduledAt: 'test-value',
        timeZone: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('schedule decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.schedule({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          postId: 'test-value',
          scheduledAt: 'test-value',
          timeZone: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('submitForReview sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: {},
            sig: 'test-value',
            stream: 'test-value',
            version: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.submitForReview({
      commandId: 'test-value',
      consistency: 'strong',
      input: { postId: 'test-value', workspaceId: 'test-value' },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      commandId: 'test-value',
      consistency: 'strong',
      input: { postId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('submitForReview decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.submitForReview({
        commandId: 'test-value',
        consistency: 'strong',
        input: { postId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: {},
            sig: 'test-value',
            stream: 'test-value',
            version: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.update({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        parts: [
          { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
        ],
        postId: 'test-value',
        targets: [
          {
            firstComment: 'test-value',
            platform: 'linkedin',
            socialAccountId: 'test-value',
            targetId: 'test-value',
          },
        ],
        title: 'test-value',
        workspaceId: 'test-value',
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        parts: [
          { altTextByMediaId: { key: 'test-value' }, mediaIds: ['test-value'], text: 'test-value' },
        ],
        postId: 'test-value',
        targets: [
          {
            firstComment: 'test-value',
            platform: 'linkedin',
            socialAccountId: 'test-value',
            targetId: 'test-value',
          },
        ],
        title: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('update decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.update({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          parts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          postId: 'test-value',
          targets: [
            {
              firstComment: 'test-value',
              platform: 'linkedin',
              socialAccountId: 'test-value',
              targetId: 'test-value',
            },
          ],
          title: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            posts: {
              key: {
                partCount: -9007199254740991,
                parts: [
                  {
                    altTextByMediaId: { key: 'test-value' },
                    mediaIds: ['test-value'],
                    text: 'test-value',
                  },
                ],
                previewText: 'test-value',
                publishedAt: 'test-value',
                scheduledAt: 'test-value',
                status: 'draft',
                targetCount: -9007199254740991,
                targets: [
                  {
                    firstComment: 'test-value',
                    platform: 'linkedin',
                    socialAccountId: 'test-value',
                    targetId: 'test-value',
                  },
                ],
                timeZone: 'test-value',
                title: 'test-value',
              },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.get({
      key: 'test-value',
      stream: 'test-value',
      version: 1,
      sig: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('stream')).toBe('test-value');
    expect(parsedUrl.searchParams.get('version')).toBe('1');
    expect(parsedUrl.searchParams.get('sig')).toBe('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      posts: {
        key: {
          partCount: -9007199254740991,
          parts: [
            {
              altTextByMediaId: { key: 'test-value' },
              mediaIds: ['test-value'],
              text: 'test-value',
            },
          ],
          previewText: 'test-value',
          publishedAt: 'test-value',
          scheduledAt: 'test-value',
          status: 'draft',
          targetCount: -9007199254740991,
          targets: [
            {
              firstComment: 'test-value',
              platform: 'linkedin',
              socialAccountId: 'test-value',
              targetId: 'test-value',
            },
          ],
          timeZone: 'test-value',
          title: 'test-value',
        },
      },
    });
  });

  it('get decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('watch sends the real wire request and decodes every event frame', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          'data: {"id":"test-value","event":"test-value","data":"test-value"}\n\ndata: {"id":"test-value","event":"test-value","data":"test-value"}',
          {
            status: 200,
            headers: { 'Content-Type': 'text/event-stream' },
          },
        );
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const events: unknown[] = [];
    for await (const event of await service.watch({ key: 'test-value' })) {
      events.push(event);
    }

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(events).toEqual([
      { id: 'test-value', event: 'test-value', data: 'test-value' },
      { id: 'test-value', event: 'test-value', data: 'test-value' },
    ]);
  });

  it('watch decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new PostsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const drainStream = async () => {
      const events: unknown[] = [];
      for await (const event of await service.watch({ key: 'test-value' })) {
        events.push(event);
      }
      return events;
    };

    await expect(drainStream()).rejects.toBeInstanceOf(UnauthorizedError);
  });
});

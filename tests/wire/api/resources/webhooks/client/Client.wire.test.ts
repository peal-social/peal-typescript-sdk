import { describe, it, expect, vi, afterEach } from 'vitest';
import { WebhooksClient } from '../../../../../../src/api/resources/webhooks/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnauthorizedError } from '../../../../../../src/api/errors/UnauthorizedError';
import { BadRequestError } from '../../../../../../src/api/errors/BadRequestError';

const baseUrl = 'https://wire-test.example.com';

describe('WebhooksClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('register sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: { endpointId: 'test-value' },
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

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.register({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        endpointId: 'test-value',
        events: ['post.scheduled'],
        secret: 'test-value',
        url: 'test-value',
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
        endpointId: 'test-value',
        events: ['post.scheduled'],
        secret: 'test-value',
        url: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { endpointId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('register decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.register({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          endpointId: 'test-value',
          events: ['post.scheduled'],
          secret: 'test-value',
          url: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('revoke sends the real wire request and decodes the response', async () => {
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

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.revoke({
      commandId: 'test-value',
      consistency: 'strong',
      input: { endpointId: 'test-value', workspaceId: 'test-value' },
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
      input: { endpointId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('revoke decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.revoke({
        commandId: 'test-value',
        consistency: 'strong',
        input: { endpointId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('replayDelivery sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              deliveryId: 'test-value',
              endpointId: 'test-value',
              replayedAt: 'test-value',
              status: 'queued',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.replayDelivery({
      endpointId: 'test-value',
      deliveryId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: {
        deliveryId: 'test-value',
        endpointId: 'test-value',
        replayedAt: 'test-value',
        status: 'queued',
      },
    });
  });

  it('replayDelivery decodes a 400 response as BadRequestError', async () => {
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

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.replayDelivery({ endpointId: 'test-value', deliveryId: 'test-value' }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.replayDelivery({ endpointId: 'test-value', deliveryId: 'test-value' }),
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

  it('sendTest sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              deliveryId: 'test-value',
              endpointId: 'test-value',
              eventType: 'test-value',
              status: 'queued',
              statusCode: -9007199254740991,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.sendTest({
      ...{ eventType: 'test-value' },
      endpointId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({ eventType: 'test-value' });
    expect(result).toEqual({
      data: {
        deliveryId: 'test-value',
        endpointId: 'test-value',
        eventType: 'test-value',
        status: 'queued',
        statusCode: -9007199254740991,
      },
    });
  });

  it('sendTest decodes a 400 response as BadRequestError', async () => {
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

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.sendTest({ ...{ eventType: 'test-value' }, endpointId: 'test-value' }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.sendTest({ ...{ eventType: 'test-value' }, endpointId: 'test-value' }),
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

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            endpoints: {
              key: { createdAt: 'test-value', events: ['test-value'], url: 'test-value' },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.list({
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
      endpoints: { key: { createdAt: 'test-value', events: ['test-value'], url: 'test-value' } },
    });
  });

  it('list decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new WebhooksClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.list({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });
});

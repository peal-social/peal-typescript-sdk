import { describe, it, expect, vi, afterEach } from 'vitest';
import { QueuesClient } from '../../../../../../src/api/resources/queues/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnauthorizedError } from '../../../../../../src/api/errors/UnauthorizedError';

const baseUrl = 'https://wire-test.example.com';

describe('QueuesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('configureSlots sends the real wire request and decodes the response', async () => {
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

    const service = new QueuesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.configureSlots({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        slots: [{ dayOfWeek: 0, time: { hour: 0, minute: 0 } }],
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
        slots: [{ dayOfWeek: 0, time: { hour: 0, minute: 0 } }],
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

  it('configureSlots decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new QueuesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.configureSlots({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          slots: [{ dayOfWeek: 0, time: { hour: 0, minute: 0 } }],
          timeZone: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('getSlots sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            slots: [{ dayOfWeek: 0, time: { hour: 0, minute: 0 } }],
            timeZone: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new QueuesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.getSlots({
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
      slots: [{ dayOfWeek: 0, time: { hour: 0, minute: 0 } }],
      timeZone: 'test-value',
    });
  });

  it('getSlots decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new QueuesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.getSlots({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });
});

import { describe, it, expect, vi, afterEach } from 'vitest';
import { ConnectSessionsClient } from '../../../../../../src/api/resources/connectSessions/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { BadRequestError } from '../../../../../../src/api/errors/BadRequestError';

const baseUrl = 'https://wire-test.example.com';

describe('ConnectSessionsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              candidates: [
                {
                  displayName: 'test-value',
                  externalAccountId: 'test-value',
                  handle: 'test-value',
                },
              ],
              connectUrl: 'test-value',
              createdAt: 'test-value',
              credentialsMode: 'managed_oauth',
              expiresAt: 'test-value',
              headless: true,
              id: 'test-value',
              platform: 'linkedin',
              profileId: 'test-value',
              redirectUrl: 'test-value',
              scopes: ['test-value'],
              selectedAccountIds: ['test-value'],
              status: 'pending',
              updatedAt: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConnectSessionsClient({
      baseUrl,
      token: 'test-token',
    } as BaseClientOptions);
    const result = await service.create({
      credentialsMode: 'managed_oauth',
      headless: true,
      platform: 'linkedin',
      profileId: 'test-value',
      redirectUrl: 'test-value',
      scopes: ['test-value'],
      ttlSeconds: 60,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      credentialsMode: 'managed_oauth',
      headless: true,
      platform: 'linkedin',
      profileId: 'test-value',
      redirectUrl: 'test-value',
      scopes: ['test-value'],
      ttlSeconds: 60,
    });
    expect(result).toEqual({
      data: {
        candidates: [
          { displayName: 'test-value', externalAccountId: 'test-value', handle: 'test-value' },
        ],
        connectUrl: 'test-value',
        createdAt: 'test-value',
        credentialsMode: 'managed_oauth',
        expiresAt: 'test-value',
        headless: true,
        id: 'test-value',
        platform: 'linkedin',
        profileId: 'test-value',
        redirectUrl: 'test-value',
        scopes: ['test-value'],
        selectedAccountIds: ['test-value'],
        status: 'pending',
        updatedAt: 'test-value',
      },
    });
  });

  it('create decodes a 400 response as BadRequestError', async () => {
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

    const service = new ConnectSessionsClient({
      baseUrl,
      token: 'test-token',
    } as BaseClientOptions);

    await expect(
      service.create({
        credentialsMode: 'managed_oauth',
        headless: true,
        platform: 'linkedin',
        profileId: 'test-value',
        redirectUrl: 'test-value',
        scopes: ['test-value'],
        ttlSeconds: 60,
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.create({
        credentialsMode: 'managed_oauth',
        headless: true,
        platform: 'linkedin',
        profileId: 'test-value',
        redirectUrl: 'test-value',
        scopes: ['test-value'],
        ttlSeconds: 60,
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

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              candidates: [
                {
                  displayName: 'test-value',
                  externalAccountId: 'test-value',
                  handle: 'test-value',
                },
              ],
              connectUrl: 'test-value',
              createdAt: 'test-value',
              credentialsMode: 'managed_oauth',
              expiresAt: 'test-value',
              headless: true,
              id: 'test-value',
              platform: 'linkedin',
              profileId: 'test-value',
              redirectUrl: 'test-value',
              scopes: ['test-value'],
              selectedAccountIds: ['test-value'],
              status: 'pending',
              updatedAt: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConnectSessionsClient({
      baseUrl,
      token: 'test-token',
    } as BaseClientOptions);
    const result = await service.get({ sessionId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: {
        candidates: [
          { displayName: 'test-value', externalAccountId: 'test-value', handle: 'test-value' },
        ],
        connectUrl: 'test-value',
        createdAt: 'test-value',
        credentialsMode: 'managed_oauth',
        expiresAt: 'test-value',
        headless: true,
        id: 'test-value',
        platform: 'linkedin',
        profileId: 'test-value',
        redirectUrl: 'test-value',
        scopes: ['test-value'],
        selectedAccountIds: ['test-value'],
        status: 'pending',
        updatedAt: 'test-value',
      },
    });
  });

  it('get decodes a 400 response as BadRequestError', async () => {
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

    const service = new ConnectSessionsClient({
      baseUrl,
      token: 'test-token',
    } as BaseClientOptions);

    await expect(service.get({ sessionId: 'test-value' })).rejects.toBeInstanceOf(BadRequestError);
    await expect(service.get({ sessionId: 'test-value' })).rejects.toMatchObject({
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

  it('finalize sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              candidates: [
                {
                  displayName: 'test-value',
                  externalAccountId: 'test-value',
                  handle: 'test-value',
                },
              ],
              connectUrl: 'test-value',
              createdAt: 'test-value',
              credentialsMode: 'managed_oauth',
              expiresAt: 'test-value',
              headless: true,
              id: 'test-value',
              platform: 'linkedin',
              profileId: 'test-value',
              redirectUrl: 'test-value',
              scopes: ['test-value'],
              selectedAccountIds: ['test-value'],
              status: 'pending',
              updatedAt: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConnectSessionsClient({
      baseUrl,
      token: 'test-token',
    } as BaseClientOptions);
    const result = await service.finalize({
      ...{ selectedAccountIds: ['test-value'] },
      sessionId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({ selectedAccountIds: ['test-value'] });
    expect(result).toEqual({
      data: {
        candidates: [
          { displayName: 'test-value', externalAccountId: 'test-value', handle: 'test-value' },
        ],
        connectUrl: 'test-value',
        createdAt: 'test-value',
        credentialsMode: 'managed_oauth',
        expiresAt: 'test-value',
        headless: true,
        id: 'test-value',
        platform: 'linkedin',
        profileId: 'test-value',
        redirectUrl: 'test-value',
        scopes: ['test-value'],
        selectedAccountIds: ['test-value'],
        status: 'pending',
        updatedAt: 'test-value',
      },
    });
  });

  it('finalize decodes a 400 response as BadRequestError', async () => {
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

    const service = new ConnectSessionsClient({
      baseUrl,
      token: 'test-token',
    } as BaseClientOptions);

    await expect(
      service.finalize({ ...{ selectedAccountIds: ['test-value'] }, sessionId: 'test-value' }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.finalize({ ...{ selectedAccountIds: ['test-value'] }, sessionId: 'test-value' }),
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
});

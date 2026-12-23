import { describe, it, expect, vi, afterEach } from 'vitest';
import { ProfilesClient } from '../../../../../../src/api/resources/profiles/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { BadRequestError } from '../../../../../../src/api/errors/BadRequestError';

const baseUrl = 'https://wire-test.example.com';

describe('ProfilesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: [
              {
                createdAt: 'test-value',
                displayName: 'test-value',
                externalId: 'test-value',
                id: 'test-value',
                metadata: { key: 'test-value' },
                organizationId: 'test-value',
                timeZone: 'test-value',
                updatedAt: 'test-value',
              },
            ],
            pagination: { hasMore: true, nextCursor: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ProfilesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      externalId: 'test-value',
      limit: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('externalId')).toBe('test-value');
    expect(parsedUrl.searchParams.get('limit')).toBe('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: [
        {
          createdAt: 'test-value',
          displayName: 'test-value',
          externalId: 'test-value',
          id: 'test-value',
          metadata: { key: 'test-value' },
          organizationId: 'test-value',
          timeZone: 'test-value',
          updatedAt: 'test-value',
        },
      ],
      pagination: { hasMore: true, nextCursor: 'test-value' },
    });
  });

  it('list decodes a 400 response as BadRequestError', async () => {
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

    const service = new ProfilesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.list({ cursor: 'test-value', externalId: 'test-value', limit: 'test-value' }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.list({ cursor: 'test-value', externalId: 'test-value', limit: 'test-value' }),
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

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              createdAt: 'test-value',
              displayName: 'test-value',
              externalId: 'test-value',
              id: 'test-value',
              metadata: { key: 'test-value' },
              organizationId: 'test-value',
              timeZone: 'test-value',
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

    const service = new ProfilesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.create({
      displayName: 'test-value',
      externalId: 'test-value',
      metadata: { key: 'test-value' },
      timeZone: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      displayName: 'test-value',
      externalId: 'test-value',
      metadata: { key: 'test-value' },
      timeZone: 'test-value',
    });
    expect(result).toEqual({
      data: {
        createdAt: 'test-value',
        displayName: 'test-value',
        externalId: 'test-value',
        id: 'test-value',
        metadata: { key: 'test-value' },
        organizationId: 'test-value',
        timeZone: 'test-value',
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

    const service = new ProfilesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.create({
        displayName: 'test-value',
        externalId: 'test-value',
        metadata: { key: 'test-value' },
        timeZone: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.create({
        displayName: 'test-value',
        externalId: 'test-value',
        metadata: { key: 'test-value' },
        timeZone: 'test-value',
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
              createdAt: 'test-value',
              displayName: 'test-value',
              externalId: 'test-value',
              id: 'test-value',
              metadata: { key: 'test-value' },
              organizationId: 'test-value',
              timeZone: 'test-value',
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

    const service = new ProfilesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.get({ profileId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: {
        createdAt: 'test-value',
        displayName: 'test-value',
        externalId: 'test-value',
        id: 'test-value',
        metadata: { key: 'test-value' },
        organizationId: 'test-value',
        timeZone: 'test-value',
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

    const service = new ProfilesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(service.get({ profileId: 'test-value' })).rejects.toBeInstanceOf(BadRequestError);
    await expect(service.get({ profileId: 'test-value' })).rejects.toMatchObject({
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

  it('upsertByExternalId sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            created: true,
            data: {
              createdAt: 'test-value',
              displayName: 'test-value',
              externalId: 'test-value',
              id: 'test-value',
              metadata: { key: 'test-value' },
              organizationId: 'test-value',
              timeZone: 'test-value',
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

    const service = new ProfilesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.upsertByExternalId({
      ...{ displayName: 'test-value', metadata: { key: 'test-value' }, timeZone: 'test-value' },
      externalId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      displayName: 'test-value',
      metadata: { key: 'test-value' },
      timeZone: 'test-value',
    });
    expect(result).toEqual({
      created: true,
      data: {
        createdAt: 'test-value',
        displayName: 'test-value',
        externalId: 'test-value',
        id: 'test-value',
        metadata: { key: 'test-value' },
        organizationId: 'test-value',
        timeZone: 'test-value',
        updatedAt: 'test-value',
      },
    });
  });

  it('upsertByExternalId decodes a 400 response as BadRequestError', async () => {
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

    const service = new ProfilesClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.upsertByExternalId({
        ...{ displayName: 'test-value', metadata: { key: 'test-value' }, timeZone: 'test-value' },
        externalId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.upsertByExternalId({
        ...{ displayName: 'test-value', metadata: { key: 'test-value' }, timeZone: 'test-value' },
        externalId: 'test-value',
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
});

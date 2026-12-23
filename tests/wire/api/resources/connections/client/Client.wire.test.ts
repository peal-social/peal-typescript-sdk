import { describe, it, expect, vi, afterEach } from 'vitest';
import { ConnectionsClient } from '../../../../../../src/api/resources/connections/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { BadRequestError } from '../../../../../../src/api/errors/BadRequestError';
import { UnauthorizedError } from '../../../../../../src/api/errors/UnauthorizedError';

const baseUrl = 'https://wire-test.example.com';

describe('ConnectionsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('connectBlueskyAppPassword sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              credentialsMode: 'app_password',
              externalAccountId: 'test-value',
              handle: 'test-value',
              id: 'test-value',
              platform: 'bluesky',
              profileId: 'test-value',
              serviceUrl: 'test-value',
              status: 'active',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.connectBlueskyAppPassword({
      appPassword: 'test-value',
      identifier: 'test-value',
      profileId: 'test-value',
      serviceUrl: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      appPassword: 'test-value',
      identifier: 'test-value',
      profileId: 'test-value',
      serviceUrl: 'test-value',
    });
    expect(result).toEqual({
      data: {
        credentialsMode: 'app_password',
        externalAccountId: 'test-value',
        handle: 'test-value',
        id: 'test-value',
        platform: 'bluesky',
        profileId: 'test-value',
        serviceUrl: 'test-value',
        status: 'active',
      },
    });
  });

  it('connectBlueskyAppPassword decodes a 400 response as BadRequestError', async () => {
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.connectBlueskyAppPassword({
        appPassword: 'test-value',
        identifier: 'test-value',
        profileId: 'test-value',
        serviceUrl: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.connectBlueskyAppPassword({
        appPassword: 'test-value',
        identifier: 'test-value',
        profileId: 'test-value',
        serviceUrl: 'test-value',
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

  it('connect sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: { socialAccountId: 'test-value' },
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.connect({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        displayName: 'test-value',
        externalAccountId: 'test-value',
        handle: 'test-value',
        loginKind: 'instagramLogin',
        platform: 'linkedin',
        profileId: 'test-value',
        socialAccountId: 'test-value',
        tokenExpiresAt: 'test-value',
        vaultRef: 'test-value',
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
        displayName: 'test-value',
        externalAccountId: 'test-value',
        handle: 'test-value',
        loginKind: 'instagramLogin',
        platform: 'linkedin',
        profileId: 'test-value',
        socialAccountId: 'test-value',
        tokenExpiresAt: 'test-value',
        vaultRef: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { socialAccountId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('connect decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.connect({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          displayName: 'test-value',
          externalAccountId: 'test-value',
          handle: 'test-value',
          loginKind: 'instagramLogin',
          platform: 'linkedin',
          profileId: 'test-value',
          socialAccountId: 'test-value',
          tokenExpiresAt: 'test-value',
          vaultRef: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('createConnectLink sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: { connectLinkId: 'test-value' },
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.createConnectLink({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        allowedAdNetworks: ['meta'],
        allowedPlatforms: ['linkedin'],
        connectLinkId: 'test-value',
        expiresAt: 'test-value',
        label: 'test-value',
        maxUses: 1,
        tokenDigest: 'test-value',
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
        allowedAdNetworks: ['meta'],
        allowedPlatforms: ['linkedin'],
        connectLinkId: 'test-value',
        expiresAt: 'test-value',
        label: 'test-value',
        maxUses: 1,
        tokenDigest: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { connectLinkId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('createConnectLink decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.createConnectLink({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          allowedAdNetworks: ['meta'],
          allowedPlatforms: ['linkedin'],
          connectLinkId: 'test-value',
          expiresAt: 'test-value',
          label: 'test-value',
          maxUses: 1,
          tokenDigest: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('disconnect sends the real wire request and decodes the response', async () => {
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.disconnect({
      commandId: 'test-value',
      consistency: 'strong',
      input: { socialAccountId: 'test-value', workspaceId: 'test-value' },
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
      input: { socialAccountId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('disconnect decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.disconnect({
        commandId: 'test-value',
        consistency: 'strong',
        input: { socialAccountId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('revokeConnectLink sends the real wire request and decodes the response', async () => {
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.revokeConnectLink({
      commandId: 'test-value',
      consistency: 'strong',
      input: { connectLinkId: 'test-value', workspaceId: 'test-value' },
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
      input: { connectLinkId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('revokeConnectLink decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.revokeConnectLink({
        commandId: 'test-value',
        consistency: 'strong',
        input: { connectLinkId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('setXAnalyticsOptIn sends the real wire request and decodes the response', async () => {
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.setXAnalyticsOptIn({
      commandId: 'test-value',
      consistency: 'strong',
      input: { enabled: true, socialAccountId: 'test-value', workspaceId: 'test-value' },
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
      input: { enabled: true, socialAccountId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('setXAnalyticsOptIn decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.setXAnalyticsOptIn({
        commandId: 'test-value',
        consistency: 'strong',
        input: { enabled: true, socialAccountId: 'test-value', workspaceId: 'test-value' },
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
            connectLinks: {
              key: {
                expiresAt: 'test-value',
                label: 'test-value',
                maxUses: -9007199254740991,
                uses: -9007199254740991,
              },
            },
            connections: {
              key: {
                displayName: 'test-value',
                handle: 'test-value',
                loginKind: 'instagramLogin',
                platform: 'linkedin',
                profileId: 'test-value',
                status: 'active',
                tokenExpiresAt: 'test-value',
                xAnalyticsOptIn: true,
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
      connectLinks: {
        key: {
          expiresAt: 'test-value',
          label: 'test-value',
          maxUses: -9007199254740991,
          uses: -9007199254740991,
        },
      },
      connections: {
        key: {
          displayName: 'test-value',
          handle: 'test-value',
          loginKind: 'instagramLogin',
          platform: 'linkedin',
          profileId: 'test-value',
          status: 'active',
          tokenExpiresAt: 'test-value',
          xAnalyticsOptIn: true,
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

    const service = new ConnectionsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

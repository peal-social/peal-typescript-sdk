import { describe, it, expect, vi, afterEach } from 'vitest';
import { BillingClient } from '../../../../../../src/api/resources/billing/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnauthorizedError } from '../../../../../../src/api/errors/UnauthorizedError';
import { BadRequestError } from '../../../../../../src/api/errors/BadRequestError';

const baseUrl = 'https://wire-test.example.com';

describe('BillingClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('cancelSubscription sends the real wire request and decodes the response', async () => {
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

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.cancelSubscription({
      commandId: 'test-value',
      consistency: 'strong',
      input: { cancelImmediately: true, workspaceId: 'test-value' },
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
      input: { cancelImmediately: true, workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('cancelSubscription decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.cancelSubscription({
        commandId: 'test-value',
        consistency: 'strong',
        input: { cancelImmediately: true, workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('configureXGuardrail sends the real wire request and decodes the response', async () => {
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

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.configureXGuardrail({
      commandId: 'test-value',
      consistency: 'strong',
      input: { mode: 'includedAllowance', monthlyCapCents: 0, workspaceId: 'test-value' },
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
      input: { mode: 'includedAllowance', monthlyCapCents: 0, workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('configureXGuardrail decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.configureXGuardrail({
        commandId: 'test-value',
        consistency: 'strong',
        input: { mode: 'includedAllowance', monthlyCapCents: 0, workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('removePaymentMethod sends the real wire request and decodes the response', async () => {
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

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.removePaymentMethod({
      commandId: 'test-value',
      consistency: 'strong',
      input: { workspaceId: 'test-value' },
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
      input: { workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('removePaymentMethod decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.removePaymentMethod({
        commandId: 'test-value',
        consistency: 'strong',
        input: { workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('getUsage sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              accountsConnected: 0,
              dlqCount: 0,
              planTier: 'test-value',
              postsPublishedThisMonth: 0,
              profilesCount: 0,
              webhookEndpointsActive: 0,
              workspaceId: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.getUsage();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: {
        accountsConnected: 0,
        dlqCount: 0,
        planTier: 'test-value',
        postsPublishedThisMonth: 0,
        profilesCount: 0,
        webhookEndpointsActive: 0,
        workspaceId: 'test-value',
      },
    });
  });

  it('getUsage decodes a 400 response as BadRequestError', async () => {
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

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(service.getUsage()).rejects.toBeInstanceOf(BadRequestError);
    await expect(service.getUsage()).rejects.toMatchObject({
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

  it('getEntitlements sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            billingEnabled: true,
            byoXAppConfigured: true,
            cancelAtPeriodEnd: true,
            closed: true,
            hasPaymentMethod: true,
            tier: 'free',
            usageMonth: 'test-value',
            xBillingMode: 'includedAllowance',
            xMonthSpendCents: 0,
            xMonthlyCapCents: 0,
            xStandardPostsUsed: 0,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.getEntitlements({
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
      billingEnabled: true,
      byoXAppConfigured: true,
      cancelAtPeriodEnd: true,
      closed: true,
      hasPaymentMethod: true,
      tier: 'free',
      usageMonth: 'test-value',
      xBillingMode: 'includedAllowance',
      xMonthSpendCents: 0,
      xMonthlyCapCents: 0,
      xStandardPostsUsed: 0,
    });
  });

  it('getEntitlements decodes a 401 response as UnauthorizedError', async () => {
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

    const service = new BillingClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.getEntitlements({
        key: 'test-value',
        stream: 'test-value',
        version: 1,
        sig: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });
});

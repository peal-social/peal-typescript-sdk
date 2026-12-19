import { describe, it, expect, vi, afterEach } from 'vitest';
import { _FernRoot_Client } from '../../../../src/api/client/Client';
import type { BaseClientOptions } from '../../../../src/http/types';
import { UnauthorizedError } from '../../../../src/api/errors/UnauthorizedError';

const baseUrl = 'https://wire-test.example.com';

describe('_FernRoot_Client (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('acceptInvitation sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.acceptInvitation({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        email: 'test-value',
        invitationId: 'test-value',
        userId: 'test-value',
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
        email: 'test-value',
        invitationId: 'test-value',
        userId: 'test-value',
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

  it('acceptInvitation decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.acceptInvitation({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          email: 'test-value',
          invitationId: 'test-value',
          userId: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.acceptInvitation({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          email: 'test-value',
          invitationId: 'test-value',
          userId: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('approveChange sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.approveChange({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        adAccountId: 'test-value',
        proposalId: 'test-value',
        remainingDaysInMonth: 1,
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
        adAccountId: 'test-value',
        proposalId: 'test-value',
        remainingDaysInMonth: 1,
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

  it('approveChange decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.approveChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          proposalId: 'test-value',
          remainingDaysInMonth: 1,
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.approveChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          proposalId: 'test-value',
          remainingDaysInMonth: 1,
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.cancel({
        commandId: 'test-value',
        consistency: 'strong',
        input: { postId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.cancel({
        commandId: 'test-value',
        consistency: 'strong',
        input: { postId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.cancelSubscription({
        commandId: 'test-value',
        consistency: 'strong',
        input: { cancelImmediately: true, workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.cancelSubscription({
        commandId: 'test-value',
        consistency: 'strong',
        input: { cancelImmediately: true, workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('changeMemberRole sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.changeMemberRole({
      commandId: 'test-value',
      consistency: 'strong',
      input: { role: 'owner', userId: 'test-value', workspaceId: 'test-value' },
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
      input: { role: 'owner', userId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('changeMemberRole decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.changeMemberRole({
        commandId: 'test-value',
        consistency: 'strong',
        input: { role: 'owner', userId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.changeMemberRole({
        commandId: 'test-value',
        consistency: 'strong',
        input: { role: 'owner', userId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('configureWrites sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.configureWrites({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        adAccountId: 'test-value',
        dailyBudgetCapCents: 0,
        enableWrites: true,
        monthlySpendCeilingCents: 0,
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
        adAccountId: 'test-value',
        dailyBudgetCapCents: 0,
        enableWrites: true,
        monthlySpendCeilingCents: 0,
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

  it('configureWrites decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.configureWrites({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          dailyBudgetCapCents: 0,
          enableWrites: true,
          monthlySpendCeilingCents: 0,
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.configureWrites({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          dailyBudgetCapCents: 0,
          enableWrites: true,
          monthlySpendCeilingCents: 0,
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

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
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.configureXGuardrail({
        commandId: 'test-value',
        consistency: 'strong',
        input: { mode: 'includedAllowance', monthlyCapCents: 0, workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.configureXGuardrail({
        commandId: 'test-value',
        consistency: 'strong',
        input: { mode: 'includedAllowance', monthlyCapCents: 0, workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('connectAccount sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: { adAccountId: 'test-value' },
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.connectAccount({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        adAccountId: 'test-value',
        defaultAttributionWindow: '1d_view_7d_click',
        displayName: 'test-value',
        externalAccountId: 'test-value',
        network: 'meta',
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
        adAccountId: 'test-value',
        defaultAttributionWindow: '1d_view_7d_click',
        displayName: 'test-value',
        externalAccountId: 'test-value',
        network: 'meta',
        vaultRef: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { adAccountId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('connectAccount decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.connectAccount({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          defaultAttributionWindow: '1d_view_7d_click',
          displayName: 'test-value',
          externalAccountId: 'test-value',
          network: 'meta',
          vaultRef: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.connectAccount({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          defaultAttributionWindow: '1d_view_7d_click',
          displayName: 'test-value',
          externalAccountId: 'test-value',
          network: 'meta',
          vaultRef: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.connect({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        displayName: 'test-value',
        externalAccountId: 'test-value',
        handle: 'test-value',
        loginKind: 'instagramLogin',
        platform: 'linkedin',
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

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
          socialAccountId: 'test-value',
          tokenExpiresAt: 'test-value',
          vaultRef: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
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
          socialAccountId: 'test-value',
          tokenExpiresAt: 'test-value',
          vaultRef: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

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
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.create({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        idempotencyKey: 'test-value',
        parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
        postId: 'test-value',
        targets: [{ platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' }],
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
        parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
        postId: 'test-value',
        targets: [{ platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' }],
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.create({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          idempotencyKey: 'test-value',
          parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          postId: 'test-value',
          targets: [
            { platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' },
          ],
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.create({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          idempotencyKey: 'test-value',
          parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          postId: 'test-value',
          targets: [
            { platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' },
          ],
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('createBatch sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: { reviewBatchId: 'test-value' },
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.createBatch({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        expiresAt: 'test-value',
        postIds: ['test-value'],
        reviewBatchId: 'test-value',
        title: 'test-value',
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
        expiresAt: 'test-value',
        postIds: ['test-value'],
        reviewBatchId: 'test-value',
        title: 'test-value',
        tokenDigest: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { reviewBatchId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('createBatch decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.createBatch({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          expiresAt: 'test-value',
          postIds: ['test-value'],
          reviewBatchId: 'test-value',
          title: 'test-value',
          tokenDigest: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.createBatch({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          expiresAt: 'test-value',
          postIds: ['test-value'],
          reviewBatchId: 'test-value',
          title: 'test-value',
          tokenDigest: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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
            reply: { workspaceId: 'test-value' },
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.create({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        name: 'test-value',
        ownerId: 'test-value',
        slug: 'test-value',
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
        name: 'test-value',
        ownerId: 'test-value',
        slug: 'test-value',
        timeZone: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { workspaceId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('create decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.create({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          name: 'test-value',
          ownerId: 'test-value',
          slug: 'test-value',
          timeZone: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.create({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          name: 'test-value',
          ownerId: 'test-value',
          slug: 'test-value',
          timeZone: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('delete sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.delete({
      commandId: 'test-value',
      consistency: 'strong',
      input: { mediaId: 'test-value', workspaceId: 'test-value' },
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
      input: { mediaId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('delete decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.delete({
        commandId: 'test-value',
        consistency: 'strong',
        input: { mediaId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.delete({
        commandId: 'test-value',
        consistency: 'strong',
        input: { mediaId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('disconnectAccount sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.disconnectAccount({
      commandId: 'test-value',
      consistency: 'strong',
      input: { adAccountId: 'test-value', workspaceId: 'test-value' },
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
      input: { adAccountId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('disconnectAccount decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.disconnectAccount({
        commandId: 'test-value',
        consistency: 'strong',
        input: { adAccountId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.disconnectAccount({
        commandId: 'test-value',
        consistency: 'strong',
        input: { adAccountId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.disconnect({
        commandId: 'test-value',
        consistency: 'strong',
        input: { socialAccountId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.disconnect({
        commandId: 'test-value',
        consistency: 'strong',
        input: { socialAccountId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('erase sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.erase({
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

  it('erase decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.erase({
        commandId: 'test-value',
        consistency: 'strong',
        input: { workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.erase({
        commandId: 'test-value',
        consistency: 'strong',
        input: { workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('inviteMember sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.inviteMember({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        email: 'test-value',
        invitationId: 'test-value',
        role: 'owner',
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
        email: 'test-value',
        invitationId: 'test-value',
        role: 'owner',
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

  it('inviteMember decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.inviteMember({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          email: 'test-value',
          invitationId: 'test-value',
          role: 'owner',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.inviteMember({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          email: 'test-value',
          invitationId: 'test-value',
          role: 'owner',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('issueApiKey sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: { apiKeyId: 'test-value' },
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.issueApiKey({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        apiKeyId: 'test-value',
        digest: 'test-value',
        label: 'test-value',
        prefix: 'test-value',
        scopes: ['workspace:read'],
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
        apiKeyId: 'test-value',
        digest: 'test-value',
        label: 'test-value',
        prefix: 'test-value',
        scopes: ['workspace:read'],
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { apiKeyId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('issueApiKey decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.issueApiKey({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          apiKeyId: 'test-value',
          digest: 'test-value',
          label: 'test-value',
          prefix: 'test-value',
          scopes: ['workspace:read'],
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.issueApiKey({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          apiKeyId: 'test-value',
          digest: 'test-value',
          label: 'test-value',
          prefix: 'test-value',
          scopes: ['workspace:read'],
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('markReady sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.markReady({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        byteSize: 0,
        durationMs: 0,
        height: 0,
        mediaId: 'test-value',
        sha256: 'test-value',
        width: 0,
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
        byteSize: 0,
        durationMs: 0,
        height: 0,
        mediaId: 'test-value',
        sha256: 'test-value',
        width: 0,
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

  it('markReady decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.markReady({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          byteSize: 0,
          durationMs: 0,
          height: 0,
          mediaId: 'test-value',
          sha256: 'test-value',
          width: 0,
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.markReady({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          byteSize: 0,
          durationMs: 0,
          height: 0,
          mediaId: 'test-value',
          sha256: 'test-value',
          width: 0,
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('proposeChange sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: { proposalId: 'test-value' },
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.proposeChange({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        adAccountId: 'test-value',
        campaignId: 'test-value',
        currentValue: 'test-value',
        estimatedDailySpendDeltaCents: -9007199254740991,
        field: 'test-value',
        kind: 'pauseCampaign',
        linkedPostId: 'test-value',
        network: 'meta',
        proposalId: 'test-value',
        proposedDailyBudgetCents: 0,
        proposedValue: 'test-value',
        rationale: 'test-value',
        targetRef: 'test-value',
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
        adAccountId: 'test-value',
        campaignId: 'test-value',
        currentValue: 'test-value',
        estimatedDailySpendDeltaCents: -9007199254740991,
        field: 'test-value',
        kind: 'pauseCampaign',
        linkedPostId: 'test-value',
        network: 'meta',
        proposalId: 'test-value',
        proposedDailyBudgetCents: 0,
        proposedValue: 'test-value',
        rationale: 'test-value',
        targetRef: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { proposalId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('proposeChange decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.proposeChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          campaignId: 'test-value',
          currentValue: 'test-value',
          estimatedDailySpendDeltaCents: -9007199254740991,
          field: 'test-value',
          kind: 'pauseCampaign',
          linkedPostId: 'test-value',
          network: 'meta',
          proposalId: 'test-value',
          proposedDailyBudgetCents: 0,
          proposedValue: 'test-value',
          rationale: 'test-value',
          targetRef: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.proposeChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          campaignId: 'test-value',
          currentValue: 'test-value',
          estimatedDailySpendDeltaCents: -9007199254740991,
          field: 'test-value',
          kind: 'pauseCampaign',
          linkedPostId: 'test-value',
          network: 'meta',
          proposalId: 'test-value',
          proposedDailyBudgetCents: 0,
          proposedValue: 'test-value',
          rationale: 'test-value',
          targetRef: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('recordDecision sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.recordDecision({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        comment: 'test-value',
        decision: 'approved',
        postId: 'test-value',
        reviewBatchId: 'test-value',
        reviewerName: 'test-value',
        tokenDigest: 'test-value',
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
        reviewBatchId: 'test-value',
        reviewerName: 'test-value',
        tokenDigest: 'test-value',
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

  it('recordDecision decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.recordDecision({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          comment: 'test-value',
          decision: 'approved',
          postId: 'test-value',
          reviewBatchId: 'test-value',
          reviewerName: 'test-value',
          tokenDigest: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.recordDecision({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          comment: 'test-value',
          decision: 'approved',
          postId: 'test-value',
          reviewBatchId: 'test-value',
          reviewerName: 'test-value',
          tokenDigest: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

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
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('rejectChange sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.rejectChange({
      commandId: 'test-value',
      consistency: 'strong',
      input: { proposalId: 'test-value', reason: 'test-value', workspaceId: 'test-value' },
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
      input: { proposalId: 'test-value', reason: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('rejectChange decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.rejectChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: { proposalId: 'test-value', reason: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.rejectChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: { proposalId: 'test-value', reason: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('removeMember sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.removeMember({
      commandId: 'test-value',
      consistency: 'strong',
      input: { userId: 'test-value', workspaceId: 'test-value' },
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
      input: { userId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('removeMember decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.removeMember({
        commandId: 'test-value',
        consistency: 'strong',
        input: { userId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.removeMember({
        commandId: 'test-value',
        consistency: 'strong',
        input: { userId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.removePaymentMethod({
        commandId: 'test-value',
        consistency: 'strong',
        input: { workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.removePaymentMethod({
        commandId: 'test-value',
        consistency: 'strong',
        input: { workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('rename sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.rename({
      commandId: 'test-value',
      consistency: 'strong',
      input: { name: 'test-value', timeZone: 'test-value', workspaceId: 'test-value' },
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
      input: { name: 'test-value', timeZone: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('rename decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.rename({
        commandId: 'test-value',
        consistency: 'strong',
        input: { name: 'test-value', timeZone: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.rename({
        commandId: 'test-value',
        consistency: 'strong',
        input: { name: 'test-value', timeZone: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('reserveUpload sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
            reply: { mediaId: 'test-value' },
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.reserveUpload({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        byteSize: 0,
        contentType: 'image/gif',
        fileName: 'test-value',
        mediaId: 'test-value',
        storageKey: 'test-value',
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
        byteSize: 0,
        contentType: 'image/gif',
        fileName: 'test-value',
        mediaId: 'test-value',
        storageKey: 'test-value',
        workspaceId: 'test-value',
      },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: { mediaId: 'test-value' },
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('reserveUpload decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.reserveUpload({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          byteSize: 0,
          contentType: 'image/gif',
          fileName: 'test-value',
          mediaId: 'test-value',
          storageKey: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.reserveUpload({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          byteSize: 0,
          contentType: 'image/gif',
          fileName: 'test-value',
          mediaId: 'test-value',
          storageKey: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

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
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('revokeApiKey sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.revokeApiKey({
      commandId: 'test-value',
      consistency: 'strong',
      input: { apiKeyId: 'test-value', workspaceId: 'test-value' },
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
      input: { apiKeyId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('revokeApiKey decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.revokeApiKey({
        commandId: 'test-value',
        consistency: 'strong',
        input: { apiKeyId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.revokeApiKey({
        commandId: 'test-value',
        consistency: 'strong',
        input: { apiKeyId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.revokeConnectLink({
        commandId: 'test-value',
        consistency: 'strong',
        input: { connectLinkId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.revokeConnectLink({
        commandId: 'test-value',
        consistency: 'strong',
        input: { connectLinkId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('revokeInvitation sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.revokeInvitation({
      commandId: 'test-value',
      consistency: 'strong',
      input: { invitationId: 'test-value', workspaceId: 'test-value' },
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
      input: { invitationId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('revokeInvitation decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.revokeInvitation({
        commandId: 'test-value',
        consistency: 'strong',
        input: { invitationId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.revokeInvitation({
        commandId: 'test-value',
        consistency: 'strong',
        input: { invitationId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('revokeBatch sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.revokeBatch({
      commandId: 'test-value',
      consistency: 'strong',
      input: { reviewBatchId: 'test-value', workspaceId: 'test-value' },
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
      input: { reviewBatchId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('revokeBatch decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.revokeBatch({
        commandId: 'test-value',
        consistency: 'strong',
        input: { reviewBatchId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.revokeBatch({
        commandId: 'test-value',
        consistency: 'strong',
        input: { reviewBatchId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.revoke({
        commandId: 'test-value',
        consistency: 'strong',
        input: { endpointId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.revoke({
        commandId: 'test-value',
        consistency: 'strong',
        input: { endpointId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('rollbackChange sends the real wire request and decodes the response', async () => {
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.rollbackChange({
      commandId: 'test-value',
      consistency: 'strong',
      input: { proposalId: 'test-value', workspaceId: 'test-value' },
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
      input: { proposalId: 'test-value', workspaceId: 'test-value' },
    });
    expect(result).toEqual({
      commits: [{ sig: 'test-value', stream: 'test-value', version: 1 }],
      reply: {},
      sig: 'test-value',
      stream: 'test-value',
      version: 1,
    });
  });

  it('rollbackChange decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.rollbackChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: { proposalId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.rollbackChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: { proposalId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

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
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.setXAnalyticsOptIn({
        commandId: 'test-value',
        consistency: 'strong',
        input: { enabled: true, socialAccountId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.setXAnalyticsOptIn({
        commandId: 'test-value',
        consistency: 'strong',
        input: { enabled: true, socialAccountId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.submitForReview({
        commandId: 'test-value',
        consistency: 'strong',
        input: { postId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.submitForReview({
        commandId: 'test-value',
        consistency: 'strong',
        input: { postId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.update({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
        postId: 'test-value',
        targets: [{ platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' }],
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
        parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
        postId: 'test-value',
        targets: [{ platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' }],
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.update({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          postId: 'test-value',
          targets: [
            { platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' },
          ],
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.update({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          postId: 'test-value',
          targets: [
            { platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' },
          ],
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            accounts: {
              key: {
                ceiling: { currency: 'USD', dailyBudgetCapCents: 0, monthlySpendCeilingCents: 0 },
                committedDailyBudgetCents: 0,
                currentMonthSpendCents: 0,
                displayName: 'test-value',
                network: 'meta',
                status: 'connectedReadOnly',
              },
            },
            proposals: {
              key: {
                adAccountId: 'test-value',
                currentValue: 'test-value',
                estimatedDailySpendDeltaCents: -9007199254740991,
                field: 'test-value',
                kind: 'pauseCampaign',
                liveVerifiedValue: 'test-value',
                network: 'meta',
                previousValueSnapshot: 'test-value',
                proposedDailyBudgetCents: 0,
                proposedValue: 'test-value',
                rationale: 'test-value',
                status: 'pendingApproval',
                targetRef: 'test-value',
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
      accounts: {
        key: {
          ceiling: { currency: 'USD', dailyBudgetCapCents: 0, monthlySpendCeilingCents: 0 },
          committedDailyBudgetCents: 0,
          currentMonthSpendCents: 0,
          displayName: 'test-value',
          network: 'meta',
          status: 'connectedReadOnly',
        },
      },
      proposals: {
        key: {
          adAccountId: 'test-value',
          currentValue: 'test-value',
          estimatedDailySpendDeltaCents: -9007199254740991,
          field: 'test-value',
          kind: 'pauseCampaign',
          liveVerifiedValue: 'test-value',
          network: 'meta',
          previousValueSnapshot: 'test-value',
          proposedDailyBudgetCents: 0,
          proposedValue: 'test-value',
          rationale: 'test-value',
          status: 'pendingApproval',
          targetRef: 'test-value',
        },
      },
    });
  });

  it('get decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const drainStream = async () => {
      const events: unknown[] = [];
      for await (const event of await service.watch({ key: 'test-value' })) {
        events.push(event);
      }
      return events;
    };

    await expect(drainStream()).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(drainStream()).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            organicPosts: {
              key: {
                comments: 0,
                impressions: 0,
                likes: 0,
                platform: 'linkedin',
                postId: 'test-value',
                saves: 0,
                shares: 0,
                source: 'peal',
                views: 0,
              },
            },
            paidCampaigns: {
              key: {
                adAccountId: 'test-value',
                attributionWindow: '1d_view_7d_click',
                campaignId: 'test-value',
                clicks: 0,
                conversionAction: 'test-value',
                conversions: 0,
                currency: 'USD',
                impressions: 0,
                linkedPostId: 'test-value',
                network: 'meta',
                spendCents: 0,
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
      organicPosts: {
        key: {
          comments: 0,
          impressions: 0,
          likes: 0,
          platform: 'linkedin',
          postId: 'test-value',
          saves: 0,
          shares: 0,
          source: 'peal',
          views: 0,
        },
      },
      paidCampaigns: {
        key: {
          adAccountId: 'test-value',
          attributionWindow: '1d_view_7d_click',
          campaignId: 'test-value',
          clicks: 0,
          conversionAction: 'test-value',
          conversions: 0,
          currency: 'USD',
          impressions: 0,
          linkedPostId: 'test-value',
          network: 'meta',
          spendCents: 0,
        },
      },
    });
  });

  it('get decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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
                platform: 'linkedin',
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
          platform: 'linkedin',
          status: 'active',
          tokenExpiresAt: 'test-value',
          xAnalyticsOptIn: true,
        },
      },
    });
  });

  it('get decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const drainStream = async () => {
      const events: unknown[] = [];
      for await (const event of await service.watch({ key: 'test-value' })) {
        events.push(event);
      }
      return events;
    };

    await expect(drainStream()).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(drainStream()).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
      xBillingMode: 'includedAllowance',
      xMonthSpendCents: 0,
      xMonthlyCapCents: 0,
      xStandardPostsUsed: 0,
    });
  });

  it('getEntitlements decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.getEntitlements({
        key: 'test-value',
        stream: 'test-value',
        version: 1,
        sig: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.getEntitlements({
        key: 'test-value',
        stream: 'test-value',
        version: 1,
        sig: 'test-value',
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('getKeys sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            apiKeys: {
              key: { label: 'test-value', prefix: 'test-value', scopes: ['workspace:read'] },
            },
            oauthClients: {
              key: { clientId: 'test-value', clientName: 'test-value', scopes: ['workspace:read'] },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.getKeys({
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
      apiKeys: { key: { label: 'test-value', prefix: 'test-value', scopes: ['workspace:read'] } },
      oauthClients: {
        key: { clientId: 'test-value', clientName: 'test-value', scopes: ['workspace:read'] },
      },
    });
  });

  it('getKeys decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.getKeys({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.getKeys({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('getMembers sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            erased: true,
            invitations: { key: { email: 'test-value', role: 'owner' } },
            members: { key: 'owner' },
            name: 'test-value',
            slug: 'test-value',
            timeZone: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.getMembers({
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
      erased: true,
      invitations: { key: { email: 'test-value', role: 'owner' } },
      members: { key: 'owner' },
      name: 'test-value',
      slug: 'test-value',
      timeZone: 'test-value',
    });
  });

  it('getMembers decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.getMembers({
        key: 'test-value',
        stream: 'test-value',
        version: 1,
        sig: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.getMembers({
        key: 'test-value',
        stream: 'test-value',
        version: 1,
        sig: 'test-value',
      }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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
                parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
                previewText: 'test-value',
                scheduledAt: 'test-value',
                status: 'draft',
                targetCount: -9007199254740991,
                targets: [
                  { platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' },
                ],
                timeZone: 'test-value',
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
          parts: [{ mediaIds: ['test-value'], text: 'test-value' }],
          previewText: 'test-value',
          scheduledAt: 'test-value',
          status: 'draft',
          targetCount: -9007199254740991,
          targets: [
            { platform: 'linkedin', socialAccountId: 'test-value', targetId: 'test-value' },
          ],
          timeZone: 'test-value',
        },
      },
    });
  });

  it('get decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const drainStream = async () => {
      const events: unknown[] = [];
      for await (const event of await service.watch({ key: 'test-value' })) {
        events.push(event);
      }
      return events;
    };

    await expect(drainStream()).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(drainStream()).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            batches: {
              key: {
                decidedCount: -9007199254740991,
                expiresAt: 'test-value',
                postCount: -9007199254740991,
                status: 'open',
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

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
      batches: {
        key: {
          decidedCount: -9007199254740991,
          expiresAt: 'test-value',
          postCount: -9007199254740991,
          status: 'open',
          title: 'test-value',
        },
      },
    });
  });

  it('get decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = { _tag: 'NotSignedIn' };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new _FernRoot_Client({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toMatchObject({ body: { _tag: 'NotSignedIn' } });
  });
});

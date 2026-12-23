import { describe, it, expect, vi, afterEach } from 'vitest';
import { AdsClient } from '../../../../../../src/api/resources/ads/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { BadRequestError } from '../../../../../../src/api/errors/BadRequestError';
import { UnauthorizedError } from '../../../../../../src/api/errors/UnauthorizedError';

const baseUrl = 'https://wire-test.example.com';

describe('AdsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('proposeChangeSheet sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              adAccountId: 'test-value',
              approvedBy: 'test-value',
              budgetDeltaPct: 1,
              createdAt: 'test-value',
              currency: 'test-value',
              currentValue: 'test-value',
              field: 'test-value',
              id: 'test-value',
              kind: 'pauseCampaign',
              learningPhaseWarning: true,
              network: 'meta',
              proposedBy: 'test-value',
              proposedByKind: 'member',
              proposedValue: 'test-value',
              rationale: 'test-value',
              status: 'pendingApproval',
              targetRef: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.proposeChangeSheet({
      adAccountId: 'test-value',
      currency: 'test-value',
      currentDailyBudgetMinorUnits: 0,
      currentValue: 'test-value',
      field: 'test-value',
      kind: 'pauseCampaign',
      network: 'meta',
      proposedDailyBudgetMinorUnits: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      targetRef: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      adAccountId: 'test-value',
      currency: 'test-value',
      currentDailyBudgetMinorUnits: 0,
      currentValue: 'test-value',
      field: 'test-value',
      kind: 'pauseCampaign',
      network: 'meta',
      proposedDailyBudgetMinorUnits: 0,
      proposedValue: 'test-value',
      rationale: 'test-value',
      targetRef: 'test-value',
    });
    expect(result).toEqual({
      data: {
        adAccountId: 'test-value',
        approvedBy: 'test-value',
        budgetDeltaPct: 1,
        createdAt: 'test-value',
        currency: 'test-value',
        currentValue: 'test-value',
        field: 'test-value',
        id: 'test-value',
        kind: 'pauseCampaign',
        learningPhaseWarning: true,
        network: 'meta',
        proposedBy: 'test-value',
        proposedByKind: 'member',
        proposedValue: 'test-value',
        rationale: 'test-value',
        status: 'pendingApproval',
        targetRef: 'test-value',
      },
    });
  });

  it('proposeChangeSheet decodes a 400 response as BadRequestError', async () => {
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.proposeChangeSheet({
        adAccountId: 'test-value',
        currency: 'test-value',
        currentDailyBudgetMinorUnits: 0,
        currentValue: 'test-value',
        field: 'test-value',
        kind: 'pauseCampaign',
        network: 'meta',
        proposedDailyBudgetMinorUnits: 0,
        proposedValue: 'test-value',
        rationale: 'test-value',
        targetRef: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.proposeChangeSheet({
        adAccountId: 'test-value',
        currency: 'test-value',
        currentDailyBudgetMinorUnits: 0,
        currentValue: 'test-value',
        field: 'test-value',
        kind: 'pauseCampaign',
        network: 'meta',
        proposedDailyBudgetMinorUnits: 0,
        proposedValue: 'test-value',
        rationale: 'test-value',
        targetRef: 'test-value',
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

  it('getChangeSheet sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              adAccountId: 'test-value',
              approvedBy: 'test-value',
              budgetDeltaPct: 1,
              createdAt: 'test-value',
              currency: 'test-value',
              currentValue: 'test-value',
              field: 'test-value',
              id: 'test-value',
              kind: 'pauseCampaign',
              learningPhaseWarning: true,
              network: 'meta',
              proposedBy: 'test-value',
              proposedByKind: 'member',
              proposedValue: 'test-value',
              rationale: 'test-value',
              status: 'pendingApproval',
              targetRef: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.getChangeSheet({ changeSheetId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: {
        adAccountId: 'test-value',
        approvedBy: 'test-value',
        budgetDeltaPct: 1,
        createdAt: 'test-value',
        currency: 'test-value',
        currentValue: 'test-value',
        field: 'test-value',
        id: 'test-value',
        kind: 'pauseCampaign',
        learningPhaseWarning: true,
        network: 'meta',
        proposedBy: 'test-value',
        proposedByKind: 'member',
        proposedValue: 'test-value',
        rationale: 'test-value',
        status: 'pendingApproval',
        targetRef: 'test-value',
      },
    });
  });

  it('getChangeSheet decodes a 400 response as BadRequestError', async () => {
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(service.getChangeSheet({ changeSheetId: 'test-value' })).rejects.toBeInstanceOf(
      BadRequestError,
    );
    await expect(service.getChangeSheet({ changeSheetId: 'test-value' })).rejects.toMatchObject({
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.configureWrites({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        adAccountId: 'test-value',
        currency: 'test-value',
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
        currency: 'test-value',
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.configureWrites({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          currency: 'test-value',
          dailyBudgetCapCents: 0,
          enableWrites: true,
          monthlySpendCeilingCents: 0,
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.connectAccount({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        adAccountId: 'test-value',
        currency: 'test-value',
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
        currency: 'test-value',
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.connectAccount({
        commandId: 'test-value',
        consistency: 'strong',
        input: {
          adAccountId: 'test-value',
          currency: 'test-value',
          defaultAttributionWindow: '1d_view_7d_click',
          displayName: 'test-value',
          externalAccountId: 'test-value',
          network: 'meta',
          vaultRef: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.disconnectAccount({
        commandId: 'test-value',
        consistency: 'strong',
        input: { adAccountId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.rejectChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: { proposalId: 'test-value', reason: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.rollbackChange({
        commandId: 'test-value',
        consistency: 'strong',
        input: { proposalId: 'test-value', workspaceId: 'test-value' },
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
            accounts: {
              key: {
                ceiling: {
                  currency: 'test-value',
                  dailyBudgetCapCents: 0,
                  learningPhaseWarnDeltaPct: 1,
                  max24hBudgetDeltaPct: 1,
                  maxCampaignsCreatedPer24h: 0,
                  monthlySpendCeilingCents: 0,
                },
                committedDailyBudgetCents: 0,
                currency: 'test-value',
                currentMonthSpendCents: 0,
                displayName: 'test-value',
                network: 'meta',
                status: 'connectedReadOnly',
              },
            },
            proposals: {
              key: {
                adAccountId: 'test-value',
                approvedBy: 'test-value',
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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
          ceiling: {
            currency: 'test-value',
            dailyBudgetCapCents: 0,
            learningPhaseWarnDeltaPct: 1,
            max24hBudgetDeltaPct: 1,
            maxCampaignsCreatedPer24h: 0,
            monthlySpendCeilingCents: 0,
          },
          committedDailyBudgetCents: 0,
          currency: 'test-value',
          currentMonthSpendCents: 0,
          displayName: 'test-value',
          network: 'meta',
          status: 'connectedReadOnly',
        },
      },
      proposals: {
        key: {
          adAccountId: 'test-value',
          approvedBy: 'test-value',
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

    const service = new AdsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

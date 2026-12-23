import { describe, it, expect, vi } from 'vitest';
import { BillingClient } from '../../../../../../src/api/resources/billing/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('BillingClient', () => {
  it('cancelSubscription builds the expected request', async () => {
    const service = new BillingClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.cancelSubscription({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/CancelSubscription');
  });

  it('configureXGuardrail builds the expected request', async () => {
    const service = new BillingClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.configureXGuardrail({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/ConfigureXGuardrail');
  });

  it('removePaymentMethod builds the expected request', async () => {
    const service = new BillingClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.removePaymentMethod({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/RemovePaymentMethod');
  });

  it('getUsage builds the expected request', async () => {
    const service = new BillingClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getUsage();

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/usage');
  });

  it('getEntitlements builds the expected request', async () => {
    const service = new BillingClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getEntitlements({
      key: 'test-value',
      stream: 'test-value',
      version: 1,
      sig: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/WorkspaceEntitlements/{key}');
    expect(request.pathParams.get('key')?.value).toEqual('test-value');
    expect(request.queryParams.get('stream')?.value).toEqual('test-value');
    expect(request.queryParams.get('version')?.value).toEqual(1);
    expect(request.queryParams.get('sig')?.value).toEqual('test-value');
  });
});

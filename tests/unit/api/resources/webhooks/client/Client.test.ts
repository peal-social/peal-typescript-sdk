import { describe, it, expect, vi } from 'vitest';
import { WebhooksClient } from '../../../../../../src/api/resources/webhooks/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('WebhooksClient', () => {
  it('register builds the expected request', async () => {
    const service = new WebhooksClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.register({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/RegisterWebhookEndpoint');
  });

  it('revoke builds the expected request', async () => {
    const service = new WebhooksClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.revoke({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/RevokeWebhookEndpoint');
  });

  it('replayDelivery builds the expected request', async () => {
    const service = new WebhooksClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.replayDelivery({ endpointId: 'test-value', deliveryId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/webhooks/endpoints/{endpointId}/deliveries/{deliveryId}/replay');
    expect(request.pathParams.get('endpointId')?.value).toEqual('test-value');
    expect(request.pathParams.get('deliveryId')?.value).toEqual('test-value');
  });

  it('sendTest builds the expected request', async () => {
    const service = new WebhooksClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.sendTest({ ...({} as any), endpointId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/webhooks/endpoints/{endpointId}/test');
    expect(request.pathParams.get('endpointId')?.value).toEqual('test-value');
  });

  it('list builds the expected request', async () => {
    const service = new WebhooksClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/WorkspaceWebhooks/{key}');
    expect(request.pathParams.get('key')?.value).toEqual('test-value');
    expect(request.queryParams.get('stream')?.value).toEqual('test-value');
    expect(request.queryParams.get('version')?.value).toEqual(1);
    expect(request.queryParams.get('sig')?.value).toEqual('test-value');
  });
});

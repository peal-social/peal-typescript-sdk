import { describe, it, expect, vi } from 'vitest';
import { AnalyticsClient } from '../../../../../../src/api/resources/analytics/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('AnalyticsClient', () => {
  it('listAccountMetrics builds the expected request', async () => {
    const service = new AnalyticsClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.listAccountMetrics({
      connectionId: 'test-value',
      cursor: 'test-value',
      limit: 'test-value',
      platform: 'test-value',
      profileId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/analytics/accounts');
    expect(request.queryParams.get('connectionId')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('limit')?.value).toEqual('test-value');
    expect(request.queryParams.get('platform')?.value).toEqual('test-value');
    expect(request.queryParams.get('profileId')?.value).toEqual('test-value');
  });

  it('listPaidAdMetrics builds the expected request', async () => {
    const service = new AnalyticsClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.listPaidAdMetrics({
      adAccountId: 'test-value',
      cursor: 'test-value',
      limit: 'test-value',
      network: 'test-value',
      profileId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/analytics/ads');
    expect(request.queryParams.get('adAccountId')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('limit')?.value).toEqual('test-value');
    expect(request.queryParams.get('network')?.value).toEqual('test-value');
    expect(request.queryParams.get('profileId')?.value).toEqual('test-value');
  });

  it('getDelta builds the expected request', async () => {
    const service = new AnalyticsClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getDelta({
      adAccountId: 'test-value',
      connectionId: 'test-value',
      limit: 'test-value',
      profileId: 'test-value',
      since: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/analytics/delta');
    expect(request.queryParams.get('adAccountId')?.value).toEqual('test-value');
    expect(request.queryParams.get('connectionId')?.value).toEqual('test-value');
    expect(request.queryParams.get('limit')?.value).toEqual('test-value');
    expect(request.queryParams.get('profileId')?.value).toEqual('test-value');
    expect(request.queryParams.get('since')?.value).toEqual('test-value');
  });

  it('listPostMetrics builds the expected request', async () => {
    const service = new AnalyticsClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.listPostMetrics({
      connectionId: 'test-value',
      cursor: 'test-value',
      limit: 'test-value',
      platform: 'test-value',
      profileId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/analytics/posts');
    expect(request.queryParams.get('connectionId')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('limit')?.value).toEqual('test-value');
    expect(request.queryParams.get('platform')?.value).toEqual('test-value');
    expect(request.queryParams.get('profileId')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new AnalyticsClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/WorkspaceAnalytics/{key}');
    expect(request.pathParams.get('key')?.value).toEqual('test-value');
    expect(request.queryParams.get('stream')?.value).toEqual('test-value');
    expect(request.queryParams.get('version')?.value).toEqual(1);
    expect(request.queryParams.get('sig')?.value).toEqual('test-value');
  });
});

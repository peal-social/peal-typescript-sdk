import { describe, it, expect, vi } from 'vitest';
import { ProfilesClient } from '../../../../../../src/api/resources/profiles/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('ProfilesClient', () => {
  it('list builds the expected request', async () => {
    const service = new ProfilesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ cursor: 'test-value', externalId: 'test-value', limit: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/profiles');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('externalId')?.value).toEqual('test-value');
    expect(request.queryParams.get('limit')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new ProfilesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/profiles');
  });

  it('get builds the expected request', async () => {
    const service = new ProfilesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get({ profileId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/profiles/{profileId}');
    expect(request.pathParams.get('profileId')?.value).toEqual('test-value');
  });

  it('upsertByExternalId builds the expected request', async () => {
    const service = new ProfilesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.upsertByExternalId({ ...({} as any), externalId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PUT');
    expect(request.path).toBe('/v1/profiles/by-external/{externalId}');
    expect(request.pathParams.get('externalId')?.value).toEqual('test-value');
  });
});

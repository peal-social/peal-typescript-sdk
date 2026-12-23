import { describe, it, expect, vi } from 'vitest';
import { ConnectSessionsClient } from '../../../../../../src/api/resources/connectSessions/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('ConnectSessionsClient', () => {
  it('create builds the expected request', async () => {
    const service = new ConnectSessionsClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/connect-sessions');
  });

  it('get builds the expected request', async () => {
    const service = new ConnectSessionsClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get({ sessionId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/connect-sessions/{sessionId}');
    expect(request.pathParams.get('sessionId')?.value).toEqual('test-value');
  });

  it('finalize builds the expected request', async () => {
    const service = new ConnectSessionsClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.finalize({ ...({} as any), sessionId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/connect-sessions/{sessionId}/finalize');
    expect(request.pathParams.get('sessionId')?.value).toEqual('test-value');
  });
});

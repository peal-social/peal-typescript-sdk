import { describe, it, expect, vi } from 'vitest';
import { CapabilitiesClient } from '../../../../../../src/api/resources/capabilities/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('CapabilitiesClient', () => {
  it('get builds the expected request', async () => {
    const service = new CapabilitiesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get();

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/capabilities');
  });
});

import { describe, it, expect, vi } from 'vitest';
import { MediaClient } from '../../../../../../src/api/resources/media/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('MediaClient', () => {
  it('delete builds the expected request', async () => {
    const service = new MediaClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/DeleteMediaAsset');
  });

  it('markReady builds the expected request', async () => {
    const service = new MediaClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.markReady({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/MarkMediaReady');
  });

  it('fromUrl builds the expected request', async () => {
    const service = new MediaClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.fromUrl({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/media/from-url');
  });

  it('initiateUpload builds the expected request', async () => {
    const service = new MediaClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.initiateUpload({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/media/uploads');
  });

  it('abortUpload builds the expected request', async () => {
    const service = new MediaClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.abortUpload({ mediaId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/media/uploads/{mediaId}');
    expect(request.pathParams.get('mediaId')?.value).toEqual('test-value');
  });

  it('completeUpload builds the expected request', async () => {
    const service = new MediaClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.completeUpload({ ...({} as any), mediaId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/media/uploads/{mediaId}/complete');
    expect(request.pathParams.get('mediaId')?.value).toEqual('test-value');
  });

  it('resignUploadParts builds the expected request', async () => {
    const service = new MediaClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.resignUploadParts({ ...({} as any), mediaId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/media/uploads/{mediaId}/parts/resign');
    expect(request.pathParams.get('mediaId')?.value).toEqual('test-value');
  });

  it('reserveUpload builds the expected request', async () => {
    const service = new MediaClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.reserveUpload({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/ReserveMediaUpload');
  });
});

import { describe, it, expect, vi, afterEach } from 'vitest';
import { MediaClient } from '../../../../../../src/api/resources/media/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnauthorizedError } from '../../../../../../src/api/errors/UnauthorizedError';
import { BadRequestError } from '../../../../../../src/api/errors/BadRequestError';

const baseUrl = 'https://wire-test.example.com';

describe('MediaClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.delete({
        commandId: 'test-value',
        consistency: 'strong',
        input: { mediaId: 'test-value', workspaceId: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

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
  });

  it('fromUrl sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              mediaId: 'test-value',
              objectKey: 'test-value',
              publicUrl: 'test-value',
              status: 'ready',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.fromUrl({
      fileName: 'test-value',
      mimeType: 'image/gif',
      profileId: 'test-value',
      sourceUrl: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      fileName: 'test-value',
      mimeType: 'image/gif',
      profileId: 'test-value',
      sourceUrl: 'test-value',
    });
    expect(result).toEqual({
      data: {
        mediaId: 'test-value',
        objectKey: 'test-value',
        publicUrl: 'test-value',
        status: 'ready',
      },
    });
  });

  it('fromUrl decodes a 400 response as BadRequestError', async () => {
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.fromUrl({
        fileName: 'test-value',
        mimeType: 'image/gif',
        profileId: 'test-value',
        sourceUrl: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.fromUrl({
        fileName: 'test-value',
        mimeType: 'image/gif',
        profileId: 'test-value',
        sourceUrl: 'test-value',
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

  it('initiateUpload sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              bucket: 'test-value',
              expiresInSeconds: -9007199254740991,
              headers: { key: 'test-value' },
              mediaId: 'test-value',
              objectKey: 'test-value',
              partSizeBytes: -9007199254740991,
              parts: [{ partNumber: -9007199254740991, uploadUrl: 'test-value' }],
              publicUrl: 'test-value',
              uploadId: 'test-value',
              uploadMode: 'single_put',
              uploadUrl: 'test-value',
              zeroRecompression: true,
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.initiateUpload({
      byteSize: 9007199254740991,
      fileName: 'test-value',
      mimeType: 'image/gif',
      multipart: true,
      partSizeBytes: 5242880,
      profileId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      byteSize: 9007199254740991,
      fileName: 'test-value',
      mimeType: 'image/gif',
      multipart: true,
      partSizeBytes: 5242880,
      profileId: 'test-value',
    });
    expect(result).toEqual({
      data: {
        bucket: 'test-value',
        expiresInSeconds: -9007199254740991,
        headers: { key: 'test-value' },
        mediaId: 'test-value',
        objectKey: 'test-value',
        partSizeBytes: -9007199254740991,
        parts: [{ partNumber: -9007199254740991, uploadUrl: 'test-value' }],
        publicUrl: 'test-value',
        uploadId: 'test-value',
        uploadMode: 'single_put',
        uploadUrl: 'test-value',
        zeroRecompression: true,
      },
    });
  });

  it('initiateUpload decodes a 400 response as BadRequestError', async () => {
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.initiateUpload({
        byteSize: 9007199254740991,
        fileName: 'test-value',
        mimeType: 'image/gif',
        multipart: true,
        partSizeBytes: 5242880,
        profileId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.initiateUpload({
        byteSize: 9007199254740991,
        fileName: 'test-value',
        mimeType: 'image/gif',
        multipart: true,
        partSizeBytes: 5242880,
        profileId: 'test-value',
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

  it('abortUpload sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              mediaId: 'test-value',
              objectKey: 'test-value',
              publicUrl: 'test-value',
              status: 'ready',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.abortUpload({ mediaId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: {
        mediaId: 'test-value',
        objectKey: 'test-value',
        publicUrl: 'test-value',
        status: 'ready',
      },
    });
  });

  it('abortUpload decodes a 400 response as BadRequestError', async () => {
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(service.abortUpload({ mediaId: 'test-value' })).rejects.toBeInstanceOf(
      BadRequestError,
    );
    await expect(service.abortUpload({ mediaId: 'test-value' })).rejects.toMatchObject({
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

  it('completeUpload sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              mediaId: 'test-value',
              objectKey: 'test-value',
              publicUrl: 'test-value',
              status: 'ready',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.completeUpload({
      ...{ parts: [{ etag: 'test-value', partNumber: 1 }], sha256: 'test-value' },
      mediaId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({
      parts: [{ etag: 'test-value', partNumber: 1 }],
      sha256: 'test-value',
    });
    expect(result).toEqual({
      data: {
        mediaId: 'test-value',
        objectKey: 'test-value',
        publicUrl: 'test-value',
        status: 'ready',
      },
    });
  });

  it('completeUpload decodes a 400 response as BadRequestError', async () => {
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.completeUpload({
        ...{ parts: [{ etag: 'test-value', partNumber: 1 }], sha256: 'test-value' },
        mediaId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.completeUpload({
        ...{ parts: [{ etag: 'test-value', partNumber: 1 }], sha256: 'test-value' },
        mediaId: 'test-value',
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

  it('resignUploadParts sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: { parts: [{ partNumber: -9007199254740991, uploadUrl: 'test-value' }] },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.resignUploadParts({
      ...{ partNumbers: [1] },
      mediaId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(JSON.parse(init.body as string)).toEqual({ partNumbers: [1] });
    expect(result).toEqual({
      data: { parts: [{ partNumber: -9007199254740991, uploadUrl: 'test-value' }] },
    });
  });

  it('resignUploadParts decodes a 400 response as BadRequestError', async () => {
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.resignUploadParts({ ...{ partNumbers: [1] }, mediaId: 'test-value' }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.resignUploadParts({ ...{ partNumbers: [1] }, mediaId: 'test-value' }),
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.reserveUpload({
      commandId: 'test-value',
      consistency: 'strong',
      input: {
        byteSize: 0,
        contentType: 'image/gif',
        fileName: 'test-value',
        mediaId: 'test-value',
        storageKey: 'test-value',
        uploadId: 'test-value',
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
        uploadId: 'test-value',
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

    const service = new MediaClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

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
          uploadId: 'test-value',
          workspaceId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });
});

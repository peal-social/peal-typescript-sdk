import { describe, it, expect, vi } from 'vitest';
import { WorkspacesClient } from '../../../../../../src/api/resources/workspaces/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('WorkspacesClient', () => {
  it('acceptInvitation builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.acceptInvitation({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/AcceptInvitation');
  });

  it('changeMemberRole builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.changeMemberRole({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/ChangeMemberRole');
  });

  it('create builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/CreateWorkspace');
  });

  it('erase builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.erase({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/EraseWorkspace');
  });

  it('inviteMember builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.inviteMember({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/InviteMember');
  });

  it('issueApiKey builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.issueApiKey({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/IssueApiKey');
  });

  it('removeMember builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.removeMember({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/RemoveMember');
  });

  it('rename builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.rename({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/RenameWorkspace');
  });

  it('revokeApiKey builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.revokeApiKey({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/RevokeApiKey');
  });

  it('revokeInvitation builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.revokeInvitation({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/RevokeInvitation');
  });

  it('getKeys builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getKeys({
      key: 'test-value',
      stream: 'test-value',
      version: 1,
      sig: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/WorkspaceKeys/{key}');
    expect(request.pathParams.get('key')?.value).toEqual('test-value');
    expect(request.queryParams.get('stream')?.value).toEqual('test-value');
    expect(request.queryParams.get('version')?.value).toEqual(1);
    expect(request.queryParams.get('sig')?.value).toEqual('test-value');
  });

  it('getMembers builds the expected request', async () => {
    const service = new WorkspacesClient({ token: 'test-token' } as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getMembers({
      key: 'test-value',
      stream: 'test-value',
      version: 1,
      sig: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/WorkspaceMembers/{key}');
    expect(request.pathParams.get('key')?.value).toEqual('test-value');
    expect(request.queryParams.get('stream')?.value).toEqual('test-value');
    expect(request.queryParams.get('version')?.value).toEqual(1);
    expect(request.queryParams.get('sig')?.value).toEqual('test-value');
  });
});

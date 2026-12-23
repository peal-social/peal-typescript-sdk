import * as core from '../../../../core';
import type * as Peal from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { PealError } from '../../../../http/errors/throwable-error';
import { requireCredential, resolveAuthHeaders } from '../../../../http/auth';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { PealEnvironment } from '../../../../http/environment';
import {
  AcceptInvitationRequest,
  acceptInvitationRequestRequest,
} from '../types/AcceptInvitationRequest';
import { CommandReceipt, commandReceiptResponse } from '../../../types/CommandReceipt';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { AcceptInvitationForbiddenResponse } from '../types/AcceptInvitationForbiddenResponse';
import { AcceptInvitationUnprocessableEntityResponse } from '../types/AcceptInvitationUnprocessableEntityResponse';
import {
  ChangeMemberRoleRequest,
  changeMemberRoleRequestRequest,
} from '../types/ChangeMemberRoleRequest';
import { ChangeMemberRoleForbiddenResponse } from '../types/ChangeMemberRoleForbiddenResponse';
import { ChangeMemberRoleUnprocessableEntityResponse } from '../types/ChangeMemberRoleUnprocessableEntityResponse';
import {
  CreateWorkspaceRequest,
  createWorkspaceRequestRequest,
} from '../types/CreateWorkspaceRequest';
import {
  CreateWorkspaceResponse,
  createWorkspaceResponseResponse,
} from '../../../types/CreateWorkspaceResponse';
import { CreateForbiddenResponse } from '../types/CreateForbiddenResponse';
import { CreateUnprocessableEntityResponse } from '../types/CreateUnprocessableEntityResponse';
import {
  EraseWorkspaceRequest,
  eraseWorkspaceRequestRequest,
} from '../types/EraseWorkspaceRequest';
import { EraseForbiddenResponse } from '../types/EraseForbiddenResponse';
import { EraseUnprocessableEntityResponse } from '../types/EraseUnprocessableEntityResponse';
import { InviteMemberRequest, inviteMemberRequestRequest } from '../types/InviteMemberRequest';
import { InviteMemberForbiddenResponse } from '../types/InviteMemberForbiddenResponse';
import { InviteMemberUnprocessableEntityResponse } from '../types/InviteMemberUnprocessableEntityResponse';
import { IssueApiKeyRequest, issueApiKeyRequestRequest } from '../types/IssueApiKeyRequest';
import {
  IssueApiKeyResponse,
  issueApiKeyResponseResponse,
} from '../../../types/IssueApiKeyResponse';
import { IssueApiKeyForbiddenResponse } from '../types/IssueApiKeyForbiddenResponse';
import { IssueApiKeyUnprocessableEntityResponse } from '../types/IssueApiKeyUnprocessableEntityResponse';
import { RemoveMemberRequest, removeMemberRequestRequest } from '../types/RemoveMemberRequest';
import { RemoveMemberForbiddenResponse } from '../types/RemoveMemberForbiddenResponse';
import { RemoveMemberUnprocessableEntityResponse } from '../types/RemoveMemberUnprocessableEntityResponse';
import {
  RenameWorkspaceRequest,
  renameWorkspaceRequestRequest,
} from '../types/RenameWorkspaceRequest';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { RenameUnprocessableEntityResponse } from '../types/RenameUnprocessableEntityResponse';
import { RevokeApiKeyRequest, revokeApiKeyRequestRequest } from '../types/RevokeApiKeyRequest';
import { RevokeApiKeyForbiddenResponse } from '../types/RevokeApiKeyForbiddenResponse';
import { RevokeApiKeyUnprocessableEntityResponse } from '../types/RevokeApiKeyUnprocessableEntityResponse';
import {
  RevokeInvitationRequest,
  revokeInvitationRequestRequest,
} from '../types/RevokeInvitationRequest';
import { RevokeInvitationForbiddenResponse } from '../types/RevokeInvitationForbiddenResponse';
import { RevokeInvitationUnprocessableEntityResponse } from '../types/RevokeInvitationUnprocessableEntityResponse';
import {
  GetKeysWorkspacesResponse,
  getKeysWorkspacesResponseResponse,
} from '../types/GetKeysWorkspacesResponse';
import { ConsistencyTimeoutEncoded } from '../../../types/ConsistencyTimeoutEncoded';
import { GetKeysWorkspacesRequest, GetMembersWorkspacesRequest } from './requests';
import {
  GetMembersWorkspacesResponse,
  getMembersWorkspacesResponseResponse,
} from '../types/GetMembersWorkspacesResponse';

export declare namespace WorkspacesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Workspaces operations.
 * Provides methods to interact with Workspaces-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WorkspacesClient extends BaseService {
  protected acceptInvitationConfig?: Partial<BaseClientOptions>;

  protected changeMemberRoleConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected eraseConfig?: Partial<BaseClientOptions>;

  protected inviteMemberConfig?: Partial<BaseClientOptions>;

  protected issueApiKeyConfig?: Partial<BaseClientOptions>;

  protected removeMemberConfig?: Partial<BaseClientOptions>;

  protected renameConfig?: Partial<BaseClientOptions>;

  protected revokeApiKeyConfig?: Partial<BaseClientOptions>;

  protected revokeInvitationConfig?: Partial<BaseClientOptions>;

  protected getKeysConfig?: Partial<BaseClientOptions>;

  protected getMembersConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for acceptInvitation.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAcceptInvitationConfig(config: Partial<BaseClientOptions>): this {
    this.acceptInvitationConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for changeMemberRole.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setChangeMemberRoleConfig(config: Partial<BaseClientOptions>): this {
    this.changeMemberRoleConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig(config: Partial<BaseClientOptions>): this {
    this.createConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for erase.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setEraseConfig(config: Partial<BaseClientOptions>): this {
    this.eraseConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for inviteMember.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setInviteMemberConfig(config: Partial<BaseClientOptions>): this {
    this.inviteMemberConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for issueApiKey.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setIssueApiKeyConfig(config: Partial<BaseClientOptions>): this {
    this.issueApiKeyConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for removeMember.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemoveMemberConfig(config: Partial<BaseClientOptions>): this {
    this.removeMemberConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for rename.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRenameConfig(config: Partial<BaseClientOptions>): this {
    this.renameConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revokeApiKey.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeApiKeyConfig(config: Partial<BaseClientOptions>): this {
    this.revokeApiKeyConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revokeInvitation.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeInvitationConfig(config: Partial<BaseClientOptions>): this {
    this.revokeInvitationConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getKeys.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetKeysConfig(config: Partial<BaseClientOptions>): this {
    this.getKeysConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getMembers.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetMembersConfig(config: Partial<BaseClientOptions>): this {
    this.getMembersConfig = config;
    return this;
  }

  /**
   * Adds the signed-in person to the workspace that invited them.
   * @param {Peal.AcceptInvitationRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.acceptInvitation({
   *         input: {
   *             email: "email",
   *             invitationId: "invitationId",
   *             userId: "userId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  acceptInvitation(
    request: Peal.AcceptInvitationRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__acceptInvitation(request, requestOptions));
  }
  private async __acceptInvitation(
    request: Peal.AcceptInvitationRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.acceptInvitationConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/AcceptInvitation')
      .setRequestSchema(acceptInvitationRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: commandReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Makes a member an `owner`, `editor`, or `approver`. A workspace always keeps at least one owner.
   * @param {Peal.ChangeMemberRoleRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.changeMemberRole({
   *         input: {
   *             role: "owner",
   *             userId: "userId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  changeMemberRole(
    request: Peal.ChangeMemberRoleRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__changeMemberRole(request, requestOptions));
  }
  private async __changeMemberRole(
    request: Peal.ChangeMemberRoleRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.changeMemberRoleConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/ChangeMemberRole')
      .setRequestSchema(changeMemberRoleRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: commandReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Creates a workspace owned by the signed-in person.
   * @param {Peal.CreateWorkspaceRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CreateWorkspaceResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.create({
   *         input: {
   *             name: "name",
   *             ownerId: "ownerId",
   *             slug: "slug",
   *             timeZone: "timeZone",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  create(
    request: Peal.CreateWorkspaceRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CreateWorkspaceResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: Peal.CreateWorkspaceRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CreateWorkspaceResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/CreateWorkspace')
      .setRequestSchema(createWorkspaceRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: createWorkspaceResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CreateWorkspaceResponse>(_request);
  }

  /**
   * Permanently deletes the workspace with its posts, media, analytics, and account access. It can't be undone.
   * @param {Peal.EraseWorkspaceRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.erase({
   *         input: {
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  erase(
    request: Peal.EraseWorkspaceRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__erase(request, requestOptions));
  }
  private async __erase(
    request: Peal.EraseWorkspaceRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.eraseConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/EraseWorkspace')
      .setRequestSchema(eraseWorkspaceRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: commandReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Emails someone an invitation to join as an `owner`, `editor`, or `approver`.
   * @param {Peal.InviteMemberRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.inviteMember({
   *         input: {
   *             email: "email",
   *             invitationId: "invitationId",
   *             role: "owner",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  inviteMember(
    request: Peal.InviteMemberRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__inviteMember(request, requestOptions));
  }
  private async __inviteMember(
    request: Peal.InviteMemberRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.inviteMemberConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/InviteMember')
      .setRequestSchema(inviteMemberRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: commandReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Creates an API key with the scopes you choose.
   * @param {Peal.IssueApiKeyRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.IssueApiKeyResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.issueApiKey({
   *         input: {
   *             apiKeyId: "apiKeyId",
   *             digest: "digest",
   *             label: "label",
   *             prefix: "prefix",
   *             scopes: ["workspace:read"],
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  issueApiKey(
    request: Peal.IssueApiKeyRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.IssueApiKeyResponse> {
    return HttpResponsePromise.fromPromise(this.__issueApiKey(request, requestOptions));
  }
  private async __issueApiKey(
    request: Peal.IssueApiKeyRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.IssueApiKeyResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.issueApiKeyConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/IssueApiKey')
      .setRequestSchema(issueApiKeyRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: issueApiKeyResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.IssueApiKeyResponse>(_request);
  }

  /**
   * Removes someone from the workspace. The last owner can't be removed.
   * @param {Peal.RemoveMemberRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.removeMember({
   *         input: {
   *             userId: "userId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  removeMember(
    request: Peal.RemoveMemberRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__removeMember(request, requestOptions));
  }
  private async __removeMember(
    request: Peal.RemoveMemberRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.removeMemberConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/RemoveMember')
      .setRequestSchema(removeMemberRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: commandReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Changes the workspace's name and timezone.
   * @param {Peal.RenameWorkspaceRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.rename({
   *         input: {
   *             name: "name",
   *             timeZone: "timeZone",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  rename(
    request: Peal.RenameWorkspaceRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__rename(request, requestOptions));
  }
  private async __rename(
    request: Peal.RenameWorkspaceRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.renameConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/RenameWorkspace')
      .setRequestSchema(renameWorkspaceRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: commandReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Revokes an API key. It stops working right away.
   * @param {Peal.RevokeApiKeyRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.revokeApiKey({
   *         input: {
   *             apiKeyId: "apiKeyId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revokeApiKey(
    request: Peal.RevokeApiKeyRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revokeApiKey(request, requestOptions));
  }
  private async __revokeApiKey(
    request: Peal.RevokeApiKeyRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.revokeApiKeyConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/RevokeApiKey')
      .setRequestSchema(revokeApiKeyRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: commandReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Cancels an invitation that hasn't been accepted.
   * @param {Peal.RevokeInvitationRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.revokeInvitation({
   *         input: {
   *             invitationId: "invitationId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revokeInvitation(
    request: Peal.RevokeInvitationRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revokeInvitation(request, requestOptions));
  }
  private async __revokeInvitation(
    request: Peal.RevokeInvitationRequest,
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.revokeInvitationConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/v1/RevokeInvitation')
      .setRequestSchema(revokeInvitationRequestRequest)
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: commandReceiptResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Lists API keys with their name, scopes, and status. It never returns the keys themselves.
   * @param {string} key - Your workspace's ID, such as `ws_northstar`.
   * @param {Peal.GetKeysWorkspacesRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetKeysWorkspacesResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.getKeys("key")
   */
  getKeys(
    key: string,
    request: Peal.GetKeysWorkspacesRequest = {},
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetKeysWorkspacesResponse> {
    return HttpResponsePromise.fromPromise(this.__getKeys(key, request, requestOptions));
  }
  private async __getKeys(
    key: string,
    request: Peal.GetKeysWorkspacesRequest = {},
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetKeysWorkspacesResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getKeysConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v1/WorkspaceKeys/{key}')
      .setRequestSchema(core.cast.identity<unknown>())
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getKeysWorkspacesResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addPathParam({
        key: 'key',
        value: key,
      })
      .addQueryParam({
        key: 'stream',
        value: request.stream,
      })
      .addQueryParam({
        key: 'version',
        value: request.version,
      })
      .addQueryParam({
        key: 'sig',
        value: request.sig,
      })
      .build();
    return this.client.callWithRawResponse<Peal.GetKeysWorkspacesResponse>(_request);
  }

  /**
   * Lists members with their roles, and invitations that are still open.
   * @param {string} key - Your workspace's ID, such as `ws_northstar`.
   * @param {Peal.GetMembersWorkspacesRequest} request
   * @param {WorkspacesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetMembersWorkspacesResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.workspaces.getMembers("key")
   */
  getMembers(
    key: string,
    request: Peal.GetMembersWorkspacesRequest = {},
    requestOptions?: WorkspacesClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetMembersWorkspacesResponse> {
    return HttpResponsePromise.fromPromise(this.__getMembers(key, request, requestOptions));
  }
  private async __getMembers(
    key: string,
    request: Peal.GetMembersWorkspacesRequest = {},
    requestOptions?: WorkspacesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetMembersWorkspacesResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getMembersConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders({
      'X-PostHog-Session-Id': resolvedConfig.postHogSessionId,
      ...resolvedConfig.headers,
    });
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/v1/WorkspaceMembers/{key}')
      .setRequestSchema(core.cast.identity<unknown>())
      .addAuthHeaders(
        await resolveAuthHeaders(
          resolvedConfig,
          async () =>
            requireCredential(
              (await Supplier.get(resolvedConfig?.token)) ?? process.env?.['PEAL_API_KEY'],
              "Please provide 'token' when initializing the client, or set the 'PEAL_API_KEY' environment variable",
            ),
          'Bearer',
        ),
      )
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: getMembersWorkspacesResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addPathParam({
        key: 'key',
        value: key,
      })
      .addQueryParam({
        key: 'stream',
        value: request.stream,
      })
      .addQueryParam({
        key: 'version',
        value: request.version,
      })
      .addQueryParam({
        key: 'sig',
        value: request.sig,
      })
      .build();
    return this.client.callWithRawResponse<Peal.GetMembersWorkspacesResponse>(_request);
  }
}

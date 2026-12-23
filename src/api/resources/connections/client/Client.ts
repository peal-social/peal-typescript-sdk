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
import { SseStream as Stream } from '../../../../http/utils/sse-stream';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { PealEnvironment } from '../../../../http/environment';
import {
  BlueskyAppPasswordConnectRequest,
  blueskyAppPasswordConnectRequestRequest,
} from '../types/BlueskyAppPasswordConnectRequest';
import {
  ConnectBlueskyAppPasswordConnectionsResponse,
  connectBlueskyAppPasswordConnectionsResponseResponse,
} from '../types/ConnectBlueskyAppPasswordConnectionsResponse';
import { ApiBadRequestErrorEncoded } from '../../../types/ApiBadRequestErrorEncoded';
import { ApiUnauthorizedErrorEncoded } from '../../../types/ApiUnauthorizedErrorEncoded';
import { ApiForbiddenErrorEncoded } from '../../../types/ApiForbiddenErrorEncoded';
import { ApiNotFoundErrorEncoded } from '../../../types/ApiNotFoundErrorEncoded';
import { ApiConflictErrorEncoded } from '../../../types/ApiConflictErrorEncoded';
import { ApiServiceUnavailableErrorEncoded } from '../../../types/ApiServiceUnavailableErrorEncoded';
import {
  ConnectSocialAccountRequest,
  connectSocialAccountRequestRequest,
} from '../types/ConnectSocialAccountRequest';
import {
  ConnectSocialAccountResponse,
  connectSocialAccountResponseResponse,
} from '../../../types/ConnectSocialAccountResponse';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { ConnectForbiddenResponse } from '../types/ConnectForbiddenResponse';
import { ConnectUnprocessableEntityResponse } from '../types/ConnectUnprocessableEntityResponse';
import {
  CreateConnectLinkRequest,
  createConnectLinkRequestRequest,
} from '../types/CreateConnectLinkRequest';
import {
  CreateConnectLinkResponse,
  createConnectLinkResponseResponse,
} from '../../../types/CreateConnectLinkResponse';
import { CreateConnectLinkForbiddenResponse } from '../types/CreateConnectLinkForbiddenResponse';
import { CreateConnectLinkUnprocessableEntityResponse } from '../types/CreateConnectLinkUnprocessableEntityResponse';
import {
  DisconnectSocialAccountRequest,
  disconnectSocialAccountRequestRequest,
} from '../types/DisconnectSocialAccountRequest';
import { CommandReceipt, commandReceiptResponse } from '../../../types/CommandReceipt';
import { DisconnectForbiddenResponse } from '../types/DisconnectForbiddenResponse';
import { DisconnectUnprocessableEntityResponse } from '../types/DisconnectUnprocessableEntityResponse';
import {
  RevokeConnectLinkRequest,
  revokeConnectLinkRequestRequest,
} from '../types/RevokeConnectLinkRequest';
import { RevokeConnectLinkForbiddenResponse } from '../types/RevokeConnectLinkForbiddenResponse';
import { RevokeConnectLinkUnprocessableEntityResponse } from '../types/RevokeConnectLinkUnprocessableEntityResponse';
import {
  SetXAnalyticsOptInRequest,
  setXAnalyticsOptInRequestRequest,
} from '../types/SetXAnalyticsOptInRequest';
import { SetXAnalyticsOptInForbiddenResponse } from '../types/SetXAnalyticsOptInForbiddenResponse';
import { SetXAnalyticsOptInUnprocessableEntityResponse } from '../types/SetXAnalyticsOptInUnprocessableEntityResponse';
import {
  GetConnectionsResponse,
  getConnectionsResponseResponse,
} from '../types/GetConnectionsResponse';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { ConsistencyTimeoutEncoded } from '../../../types/ConsistencyTimeoutEncoded';
import { GetConnectionsRequest, WatchConnectionsRequest } from './requests';
import {
  WatchConnectionsResponse,
  watchConnectionsResponseResponse,
} from '../types/WatchConnectionsResponse';

export declare namespace ConnectionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Connections operations.
 * Provides methods to interact with Connections-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ConnectionsClient extends BaseService {
  protected connectBlueskyAppPasswordConfig?: Partial<BaseClientOptions>;

  protected connectConfig?: Partial<BaseClientOptions>;

  protected createConnectLinkConfig?: Partial<BaseClientOptions>;

  protected disconnectConfig?: Partial<BaseClientOptions>;

  protected revokeConnectLinkConfig?: Partial<BaseClientOptions>;

  protected setXAnalyticsOptInConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected watchConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for connectBlueskyAppPassword.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConnectBlueskyAppPasswordConfig(config: Partial<BaseClientOptions>): this {
    this.connectBlueskyAppPasswordConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for connect.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConnectConfig(config: Partial<BaseClientOptions>): this {
    this.connectConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createConnectLink.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConnectLinkConfig(config: Partial<BaseClientOptions>): this {
    this.createConnectLinkConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for disconnect.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDisconnectConfig(config: Partial<BaseClientOptions>): this {
    this.disconnectConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revokeConnectLink.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeConnectLinkConfig(config: Partial<BaseClientOptions>): this {
    this.revokeConnectLinkConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for setXAnalyticsOptIn.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSetXAnalyticsOptInConfig(config: Partial<BaseClientOptions>): this {
    this.setXAnalyticsOptInConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for watch.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setWatchConfig(config: Partial<BaseClientOptions>): this {
    this.watchConfig = config;
    return this;
  }

  /**
   * Connects a Bluesky account with its handle and an app password. Peal stores the password encrypted.
   * @param {Peal.BlueskyAppPasswordConnectRequest} request
   * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ConnectBlueskyAppPasswordConnectionsResponse>} - Success
   *
   * @throws {@link Peal.BadRequestError}
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.NotFoundError}
   * @throws {@link Peal.ConflictError}
   * @throws {@link Peal.ServiceUnavailableError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connections.connectBlueskyAppPassword({
   *         appPassword: "appPassword",
   *         identifier: "identifier"
   *     })
   */
  connectBlueskyAppPassword(
    request: Peal.BlueskyAppPasswordConnectRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.ConnectBlueskyAppPasswordConnectionsResponse> {
    return HttpResponsePromise.fromPromise(
      this.__connectBlueskyAppPassword(request, requestOptions),
    );
  }
  private async __connectBlueskyAppPassword(
    request: Peal.BlueskyAppPasswordConnectRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ConnectBlueskyAppPasswordConnectionsResponse>> {
    const resolvedConfig = this.getResolvedConfig(
      this.connectBlueskyAppPasswordConfig,
      requestOptions,
    );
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
      .setPath('/v1/connections/bluesky/app-password')
      .setRequestSchema(blueskyAppPasswordConnectRequestRequest)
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
        schema: connectBlueskyAppPasswordConnectionsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ConnectBlueskyAppPasswordConnectionsResponse>(
      _request,
    );
  }

  /**
   * Adds a social account. The Peal app calls this for you after sign-in on the network. To connect accounts from your own product, use connect sessions.
   * @param {Peal.ConnectSocialAccountRequest} request
   * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ConnectSocialAccountResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connections.connect({
   *         input: {
   *             displayName: "displayName",
   *             externalAccountId: "externalAccountId",
   *             handle: "handle",
   *             loginKind: "instagramLogin",
   *             platform: "linkedin",
   *             socialAccountId: "socialAccountId",
   *             tokenExpiresAt: "tokenExpiresAt",
   *             vaultRef: "vaultRef",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  connect(
    request: Peal.ConnectSocialAccountRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.ConnectSocialAccountResponse> {
    return HttpResponsePromise.fromPromise(this.__connect(request, requestOptions));
  }
  private async __connect(
    request: Peal.ConnectSocialAccountRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ConnectSocialAccountResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.connectConfig, requestOptions);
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
      .setPath('/v1/ConnectSocialAccount')
      .setRequestSchema(connectSocialAccountRequestRequest)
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
        schema: connectSocialAccountResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ConnectSocialAccountResponse>(_request);
  }

  /**
   * Creates a link where a client can connect their accounts to your workspace without a Peal login.
   * @param {Peal.CreateConnectLinkRequest} request
   * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CreateConnectLinkResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connections.createConnectLink({
   *         input: {
   *             allowedAdNetworks: ["meta"],
   *             allowedPlatforms: ["linkedin"],
   *             connectLinkId: "connectLinkId",
   *             expiresAt: "expiresAt",
   *             label: "label",
   *             maxUses: 1,
   *             tokenDigest: "tokenDigest",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  createConnectLink(
    request: Peal.CreateConnectLinkRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CreateConnectLinkResponse> {
    return HttpResponsePromise.fromPromise(this.__createConnectLink(request, requestOptions));
  }
  private async __createConnectLink(
    request: Peal.CreateConnectLinkRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CreateConnectLinkResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConnectLinkConfig, requestOptions);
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
      .setPath('/v1/CreateConnectLink')
      .setRequestSchema(createConnectLinkRequestRequest)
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
        schema: createConnectLinkResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CreateConnectLinkResponse>(_request);
  }

  /**
   * Disconnects a social account and deletes its stored access. Posts that are already live stay up.
   * @param {Peal.DisconnectSocialAccountRequest} request
   * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connections.disconnect({
   *         input: {
   *             socialAccountId: "socialAccountId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  disconnect(
    request: Peal.DisconnectSocialAccountRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__disconnect(request, requestOptions));
  }
  private async __disconnect(
    request: Peal.DisconnectSocialAccountRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.disconnectConfig, requestOptions);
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
      .setPath('/v1/DisconnectSocialAccount')
      .setRequestSchema(disconnectSocialAccountRequestRequest)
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
   * Turns off a client connect link. Accounts it already connected stay connected.
   * @param {Peal.RevokeConnectLinkRequest} request
   * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connections.revokeConnectLink({
   *         input: {
   *             connectLinkId: "connectLinkId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revokeConnectLink(
    request: Peal.RevokeConnectLinkRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revokeConnectLink(request, requestOptions));
  }
  private async __revokeConnectLink(
    request: Peal.RevokeConnectLinkRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.revokeConnectLinkConfig, requestOptions);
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
      .setPath('/v1/RevokeConnectLink')
      .setRequestSchema(revokeConnectLinkRequestRequest)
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
   * Turns stats on or off for one X account. X charges $0.005 for each read, so they're off by default.
   * @param {Peal.SetXAnalyticsOptInRequest} request
   * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connections.setXAnalyticsOptIn({
   *         input: {
   *             enabled: true,
   *             socialAccountId: "socialAccountId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  setXAnalyticsOptIn(
    request: Peal.SetXAnalyticsOptInRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__setXAnalyticsOptIn(request, requestOptions));
  }
  private async __setXAnalyticsOptIn(
    request: Peal.SetXAnalyticsOptInRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.setXAnalyticsOptInConfig, requestOptions);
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
      .setPath('/v1/SetXAnalyticsOptIn')
      .setRequestSchema(setXAnalyticsOptInRequestRequest)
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
   * Returns connected social accounts with their status, and active client connect links.
   * @param {Peal.GetConnectionsRequest} request
   * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetConnectionsResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connections.get({
   *         key: "key"
   *     })
   */
  get(
    request: Peal.GetConnectionsRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetConnectionsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: Peal.GetConnectionsRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetConnectionsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig, requestOptions);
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
      .setPath('/v1/WorkspaceConnections/{key}')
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
        schema: getConnectionsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addPathParam({
        key: 'key',
        value: request.key,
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
    return this.client.callWithRawResponse<Peal.GetConnectionsResponse>(_request);
  }

  /**
   * Sends the current connections, then again whenever one is added, removed, or needs reconnecting.
   * @param {WatchConnectionsRequest} request
   * @param {ConnectionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<WatchConnectionsResponse>>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connections.watch({
   *         key: "key"
   *     })
   */
  public watch(
    request: WatchConnectionsRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): HttpResponsePromise<Stream<WatchConnectionsResponse>> {
    return HttpResponsePromise.fromPromise(this.__watch(request, requestOptions));
  }
  private async __watch(
    request: WatchConnectionsRequest,
    requestOptions?: ConnectionsClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<WatchConnectionsResponse>>> {
    const resolvedConfig = this.getResolvedConfig(this.watchConfig, requestOptions);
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
      .setPath('/v1/WorkspaceConnections/{key}/watch')
      .setRequestSchema(core.cast.identity<unknown>())
      .setEventShape({ type: 'sse' })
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
        schema: watchConnectionsResponseResponse,
        contentType: ContentType.EventStream,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403])
      .addPathParam({
        key: 'key',
        value: request.key,
      })
      .addHeaderParam({ key: 'Accept', value: 'text/event-stream' })
      .build();
    return this.client.openStream<WatchConnectionsResponse>(_request);
  }
}

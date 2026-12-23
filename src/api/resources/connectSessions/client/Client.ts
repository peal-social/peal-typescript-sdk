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
  CreateConnectSessionRequest,
  createConnectSessionRequestRequest,
} from '../types/CreateConnectSessionRequest';
import {
  CreateConnectSessionsResponse,
  createConnectSessionsResponseResponse,
} from '../types/CreateConnectSessionsResponse';
import { ApiBadRequestErrorEncoded } from '../../../types/ApiBadRequestErrorEncoded';
import { ApiUnauthorizedErrorEncoded } from '../../../types/ApiUnauthorizedErrorEncoded';
import { ApiForbiddenErrorEncoded } from '../../../types/ApiForbiddenErrorEncoded';
import { ApiNotFoundErrorEncoded } from '../../../types/ApiNotFoundErrorEncoded';
import { ApiConflictErrorEncoded } from '../../../types/ApiConflictErrorEncoded';
import { ApiServiceUnavailableErrorEncoded } from '../../../types/ApiServiceUnavailableErrorEncoded';
import {
  GetConnectSessionsResponse,
  getConnectSessionsResponseResponse,
} from '../types/GetConnectSessionsResponse';
import { FinalizeConnectSessionRequest, GetConnectSessionsRequest } from './requests';
import { finalizeConnectSessionRequestRequest } from '../types/FinalizeConnectSessionRequest';
import {
  FinalizeConnectSessionsResponse,
  finalizeConnectSessionsResponseResponse,
} from '../types/FinalizeConnectSessionsResponse';

export declare namespace ConnectSessionsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for ConnectSessions operations.
 * Provides methods to interact with ConnectSessions-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ConnectSessionsClient extends BaseService {
  protected createConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected finalizeConfig?: Partial<BaseClientOptions>;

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
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig(config: Partial<BaseClientOptions>): this {
    this.getConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for finalize.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setFinalizeConfig(config: Partial<BaseClientOptions>): this {
    this.finalizeConfig = config;
    return this;
  }

  /**
   * Creates a link where one of your customers can connect a social account. It covers one platform and works once.
   * @param {Peal.CreateConnectSessionRequest} request
   * @param {ConnectSessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CreateConnectSessionsResponse>} - Success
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
   *     await client.connectSessions.create({
   *         platform: "linkedin",
   *         profileId: "profileId",
   *         redirectUrl: "redirectUrl"
   *     })
   */
  create(
    request: Peal.CreateConnectSessionRequest,
    requestOptions?: ConnectSessionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CreateConnectSessionsResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: Peal.CreateConnectSessionRequest,
    requestOptions?: ConnectSessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CreateConnectSessionsResponse>> {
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
      .setPath('/v1/connect-sessions')
      .setRequestSchema(createConnectSessionRequestRequest)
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
        schema: createConnectSessionsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CreateConnectSessionsResponse>(_request);
  }

  /**
   * Returns a connect session's status, so you can tell whether the customer finished.
   * @param {Peal.GetConnectSessionsRequest} request
   * @param {ConnectSessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetConnectSessionsResponse>} - Success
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
   *     await client.connectSessions.get({
   *         sessionId: "sessionId"
   *     })
   */
  get(
    request: Peal.GetConnectSessionsRequest,
    requestOptions?: ConnectSessionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetConnectSessionsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: Peal.GetConnectSessionsRequest,
    requestOptions?: ConnectSessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetConnectSessionsResponse>> {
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
      .setPath('/v1/connect-sessions/{sessionId}')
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
        schema: getConnectSessionsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addPathParam({
        key: 'sessionId',
        value: request.sessionId,
      })
      .build();
    return this.client.callWithRawResponse<Peal.GetConnectSessionsResponse>(_request);
  }

  /**
   * Completes a session by choosing which connected accounts to keep. The accounts have to be connected first.
   * @param {Peal.FinalizeConnectSessionRequest} request
   * @param {ConnectSessionsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.FinalizeConnectSessionsResponse>} - Success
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
   *     await client.connectSessions.finalize({
   *         sessionId: "sessionId",
   *         selectedAccountIds: ["selectedAccountIds"]
   *     })
   */
  finalize(
    request: Peal.FinalizeConnectSessionRequest,
    requestOptions?: ConnectSessionsClient.RequestOptions,
  ): HttpResponsePromise<Peal.FinalizeConnectSessionsResponse> {
    return HttpResponsePromise.fromPromise(this.__finalize(request, requestOptions));
  }
  private async __finalize(
    request: Peal.FinalizeConnectSessionRequest,
    requestOptions?: ConnectSessionsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.FinalizeConnectSessionsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.finalizeConfig, requestOptions);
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
      .setPath('/v1/connect-sessions/{sessionId}/finalize')
      .setRequestSchema(finalizeConnectSessionRequestRequest)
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
        schema: finalizeConnectSessionsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addPathParam({
        key: 'sessionId',
        value: request.sessionId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ selectedAccountIds: request.selectedAccountIds })
      .build();
    return this.client.callWithRawResponse<Peal.FinalizeConnectSessionsResponse>(_request);
  }
}

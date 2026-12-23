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
  RegisterWebhookEndpointRequest,
  registerWebhookEndpointRequestRequest,
} from '../types/RegisterWebhookEndpointRequest';
import {
  RegisterWebhookEndpointResponse,
  registerWebhookEndpointResponseResponse,
} from '../../../types/RegisterWebhookEndpointResponse';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { RegisterForbiddenResponse } from '../types/RegisterForbiddenResponse';
import { RegisterUnprocessableEntityResponse } from '../types/RegisterUnprocessableEntityResponse';
import {
  RevokeWebhookEndpointRequest,
  revokeWebhookEndpointRequestRequest,
} from '../types/RevokeWebhookEndpointRequest';
import { CommandReceipt, commandReceiptResponse } from '../../../types/CommandReceipt';
import { RevokeForbiddenResponse } from '../types/RevokeForbiddenResponse';
import { RevokeUnprocessableEntityResponse } from '../types/RevokeUnprocessableEntityResponse';
import {
  ReplayDeliveryWebhooksResponse,
  replayDeliveryWebhooksResponseResponse,
} from '../types/ReplayDeliveryWebhooksResponse';
import { ApiBadRequestErrorEncoded } from '../../../types/ApiBadRequestErrorEncoded';
import { ApiUnauthorizedErrorEncoded } from '../../../types/ApiUnauthorizedErrorEncoded';
import { ApiForbiddenErrorEncoded } from '../../../types/ApiForbiddenErrorEncoded';
import { ApiNotFoundErrorEncoded } from '../../../types/ApiNotFoundErrorEncoded';
import { ApiConflictErrorEncoded } from '../../../types/ApiConflictErrorEncoded';
import { ApiServiceUnavailableErrorEncoded } from '../../../types/ApiServiceUnavailableErrorEncoded';
import {
  SendTestWebhookRequest,
  sendTestWebhookRequestRequest,
} from '../types/SendTestWebhookRequest';
import {
  SendTestWebhooksResponse,
  sendTestWebhooksResponseResponse,
} from '../types/SendTestWebhooksResponse';
import { ListWebhooksResponse, listWebhooksResponseResponse } from '../types/ListWebhooksResponse';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { ConsistencyTimeoutEncoded } from '../../../types/ConsistencyTimeoutEncoded';
import { ListWebhooksRequest } from './requests';

export declare namespace WebhooksClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Webhooks operations.
 * Provides methods to interact with Webhooks-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class WebhooksClient extends BaseService {
  protected registerConfig?: Partial<BaseClientOptions>;

  protected revokeConfig?: Partial<BaseClientOptions>;

  protected replayDeliveryConfig?: Partial<BaseClientOptions>;

  protected sendTestConfig?: Partial<BaseClientOptions>;

  protected listConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for register.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRegisterConfig(config: Partial<BaseClientOptions>): this {
    this.registerConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revoke.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeConfig(config: Partial<BaseClientOptions>): this {
    this.revokeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for replayDelivery.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setReplayDeliveryConfig(config: Partial<BaseClientOptions>): this {
    this.replayDeliveryConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for sendTest.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSendTestConfig(config: Partial<BaseClientOptions>): this {
    this.sendTestConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for list.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListConfig(config: Partial<BaseClientOptions>): this {
    this.listConfig = config;
    return this;
  }

  /**
   * Adds an HTTPS address that Peal calls when the events you choose happen.
   * @param {Peal.RegisterWebhookEndpointRequest} request
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.RegisterWebhookEndpointResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.webhooks.register({
   *         input: {
   *             endpointId: "endpointId",
   *             events: ["post.scheduled"],
   *             secret: "secret",
   *             url: "url",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  register(
    request: Peal.RegisterWebhookEndpointRequest,
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<Peal.RegisterWebhookEndpointResponse> {
    return HttpResponsePromise.fromPromise(this.__register(request, requestOptions));
  }
  private async __register(
    request: Peal.RegisterWebhookEndpointRequest,
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.RegisterWebhookEndpointResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.registerConfig, requestOptions);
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
      .setPath('/v1/RegisterWebhookEndpoint')
      .setRequestSchema(registerWebhookEndpointRequestRequest)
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
        schema: registerWebhookEndpointResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.RegisterWebhookEndpointResponse>(_request);
  }

  /**
   * Stops sending events to an address.
   * @param {Peal.RevokeWebhookEndpointRequest} request
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.webhooks.revoke({
   *         input: {
   *             endpointId: "endpointId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revoke(
    request: Peal.RevokeWebhookEndpointRequest,
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revoke(request, requestOptions));
  }
  private async __revoke(
    request: Peal.RevokeWebhookEndpointRequest,
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.revokeConfig, requestOptions);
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
      .setPath('/v1/RevokeWebhookEndpoint')
      .setRequestSchema(revokeWebhookEndpointRequestRequest)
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
   * Sends a failed webhook delivery again.
   * @param {string} endpointId -
   * @param {string} deliveryId -
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ReplayDeliveryWebhooksResponse>} - Success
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
   *     await client.webhooks.replayDelivery("endpointId", "deliveryId")
   */
  replayDelivery(
    endpointId: string,
    deliveryId: string,
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<Peal.ReplayDeliveryWebhooksResponse> {
    return HttpResponsePromise.fromPromise(
      this.__replayDelivery(endpointId, deliveryId, requestOptions),
    );
  }
  private async __replayDelivery(
    endpointId: string,
    deliveryId: string,
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ReplayDeliveryWebhooksResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.replayDeliveryConfig, requestOptions);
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
      .setPath('/v1/webhooks/endpoints/{endpointId}/deliveries/{deliveryId}/replay')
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
        schema: replayDeliveryWebhooksResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addPathParam({
        key: 'endpointId',
        value: endpointId,
      })
      .addPathParam({
        key: 'deliveryId',
        value: deliveryId,
      })
      .build();
    return this.client.callWithRawResponse<Peal.ReplayDeliveryWebhooksResponse>(_request);
  }

  /**
   * Sends a signed test event to a webhook.
   * @param {string} endpointId -
   * @param {Peal.SendTestWebhookRequest} request
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.SendTestWebhooksResponse>} - Success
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
   *     await client.webhooks.sendTest("endpointId", {})
   */
  sendTest(
    endpointId: string,
    request: Peal.SendTestWebhookRequest = {},
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<Peal.SendTestWebhooksResponse> {
    return HttpResponsePromise.fromPromise(this.__sendTest(endpointId, request, requestOptions));
  }
  private async __sendTest(
    endpointId: string,
    request: Peal.SendTestWebhookRequest = {},
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.SendTestWebhooksResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.sendTestConfig, requestOptions);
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
      .setPath('/v1/webhooks/endpoints/{endpointId}/test')
      .setRequestSchema(sendTestWebhookRequestRequest)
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
        schema: sendTestWebhooksResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addPathParam({
        key: 'endpointId',
        value: endpointId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.SendTestWebhooksResponse>(_request);
  }

  /**
   * Lists active webhook endpoints with their URL, events and creation time. Signing secrets are never returned. Requires an owner; API keys need the `workspace:write` scope.
   * @param {string} key - Your workspace's ID, such as `ws_northstar`.
   * @param {Peal.ListWebhooksRequest} request
   * @param {WebhooksClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ListWebhooksResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.webhooks.list("key")
   */
  list(
    key: string,
    request: Peal.ListWebhooksRequest = {},
    requestOptions?: WebhooksClient.RequestOptions,
  ): HttpResponsePromise<Peal.ListWebhooksResponse> {
    return HttpResponsePromise.fromPromise(this.__list(key, request, requestOptions));
  }
  private async __list(
    key: string,
    request: Peal.ListWebhooksRequest = {},
    requestOptions?: WebhooksClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ListWebhooksResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listConfig, requestOptions);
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
      .setPath('/v1/WorkspaceWebhooks/{key}')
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
        schema: listWebhooksResponseResponse,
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
    return this.client.callWithRawResponse<Peal.ListWebhooksResponse>(_request);
  }
}

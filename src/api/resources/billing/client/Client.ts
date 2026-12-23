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
  CancelSubscriptionRequest,
  cancelSubscriptionRequestRequest,
} from '../types/CancelSubscriptionRequest';
import { CommandReceipt, commandReceiptResponse } from '../../../types/CommandReceipt';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { CancelSubscriptionForbiddenResponse } from '../types/CancelSubscriptionForbiddenResponse';
import { CancelSubscriptionUnprocessableEntityResponse } from '../types/CancelSubscriptionUnprocessableEntityResponse';
import {
  ConfigureXGuardrailRequest,
  configureXGuardrailRequestRequest,
} from '../types/ConfigureXGuardrailRequest';
import { ConfigureXGuardrailForbiddenResponse } from '../types/ConfigureXGuardrailForbiddenResponse';
import { ConfigureXGuardrailUnprocessableEntityResponse } from '../types/ConfigureXGuardrailUnprocessableEntityResponse';
import {
  RemovePaymentMethodRequest,
  removePaymentMethodRequestRequest,
} from '../types/RemovePaymentMethodRequest';
import { RemovePaymentMethodForbiddenResponse } from '../types/RemovePaymentMethodForbiddenResponse';
import { RemovePaymentMethodUnprocessableEntityResponse } from '../types/RemovePaymentMethodUnprocessableEntityResponse';
import {
  GetUsageBillingResponse,
  getUsageBillingResponseResponse,
} from '../types/GetUsageBillingResponse';
import { ApiBadRequestErrorEncoded } from '../../../types/ApiBadRequestErrorEncoded';
import { ApiUnauthorizedErrorEncoded } from '../../../types/ApiUnauthorizedErrorEncoded';
import { ApiForbiddenErrorEncoded } from '../../../types/ApiForbiddenErrorEncoded';
import { ApiNotFoundErrorEncoded } from '../../../types/ApiNotFoundErrorEncoded';
import { ApiConflictErrorEncoded } from '../../../types/ApiConflictErrorEncoded';
import { ApiServiceUnavailableErrorEncoded } from '../../../types/ApiServiceUnavailableErrorEncoded';
import {
  GetEntitlementsBillingResponse,
  getEntitlementsBillingResponseResponse,
} from '../types/GetEntitlementsBillingResponse';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { ConsistencyTimeoutEncoded } from '../../../types/ConsistencyTimeoutEncoded';
import { GetEntitlementsBillingRequest } from './requests';

export declare namespace BillingClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Billing operations.
 * Provides methods to interact with Billing-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class BillingClient extends BaseService {
  protected cancelSubscriptionConfig?: Partial<BaseClientOptions>;

  protected configureXGuardrailConfig?: Partial<BaseClientOptions>;

  protected removePaymentMethodConfig?: Partial<BaseClientOptions>;

  protected getUsageConfig?: Partial<BaseClientOptions>;

  protected getEntitlementsConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for cancelSubscription.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelSubscriptionConfig(config: Partial<BaseClientOptions>): this {
    this.cancelSubscriptionConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for configureXGuardrail.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfigureXGuardrailConfig(config: Partial<BaseClientOptions>): this {
    this.configureXGuardrailConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for removePaymentMethod.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemovePaymentMethodConfig(config: Partial<BaseClientOptions>): this {
    this.removePaymentMethodConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getUsage.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetUsageConfig(config: Partial<BaseClientOptions>): this {
    this.getUsageConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getEntitlements.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetEntitlementsConfig(config: Partial<BaseClientOptions>): this {
    this.getEntitlementsConfig = config;
    return this;
  }

  /**
   * Cancels the workspace's plan. Set `cancelImmediately` to `false` to keep it until the end of the paid period.
   * @param {Peal.CancelSubscriptionRequest} request
   * @param {BillingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.billing.cancelSubscription({
   *         input: {
   *             cancelImmediately: true,
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  cancelSubscription(
    request: Peal.CancelSubscriptionRequest,
    requestOptions?: BillingClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__cancelSubscription(request, requestOptions));
  }
  private async __cancelSubscription(
    request: Peal.CancelSubscriptionRequest,
    requestOptions?: BillingClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.cancelSubscriptionConfig, requestOptions);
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
      .setPath('/v1/CancelSubscription')
      .setRequestSchema(cancelSubscriptionRequestRequest)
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
   * Chooses what happens after the plan's X posts are used up, and sets the monthly cap for extra ones.
   * @param {Peal.ConfigureXGuardrailRequest} request
   * @param {BillingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.billing.configureXGuardrail({
   *         input: {
   *             mode: "includedAllowance",
   *             monthlyCapCents: 1,
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  configureXGuardrail(
    request: Peal.ConfigureXGuardrailRequest,
    requestOptions?: BillingClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__configureXGuardrail(request, requestOptions));
  }
  private async __configureXGuardrail(
    request: Peal.ConfigureXGuardrailRequest,
    requestOptions?: BillingClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.configureXGuardrailConfig, requestOptions);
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
      .setPath('/v1/ConfigureXGuardrail')
      .setRequestSchema(configureXGuardrailRequestRequest)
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
   * Deletes the workspace's saved card. Cancel an active subscription first.
   * @param {Peal.RemovePaymentMethodRequest} request
   * @param {BillingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.billing.removePaymentMethod({
   *         input: {
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  removePaymentMethod(
    request: Peal.RemovePaymentMethodRequest,
    requestOptions?: BillingClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__removePaymentMethod(request, requestOptions));
  }
  private async __removePaymentMethod(
    request: Peal.RemovePaymentMethodRequest,
    requestOptions?: BillingClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.removePaymentMethodConfig, requestOptions);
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
      .setPath('/v1/RemovePaymentMethod')
      .setRequestSchema(removePaymentMethodRequestRequest)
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
   * Returns the plan, connected accounts, posts published this month, and failed webhook deliveries.
   * @param {BillingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetUsageBillingResponse>} - Success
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
   *     await client.billing.getUsage()
   */
  getUsage(
    requestOptions?: BillingClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetUsageBillingResponse> {
    return HttpResponsePromise.fromPromise(this.__getUsage(requestOptions));
  }
  private async __getUsage(
    requestOptions?: BillingClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetUsageBillingResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getUsageConfig, requestOptions);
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
      .setPath('/v1/usage')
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
        schema: getUsageBillingResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .build();
    return this.client.callWithRawResponse<Peal.GetUsageBillingResponse>(_request);
  }

  /**
   * Returns the workspace's plan, its limits, and X usage this month.
   * @param {string} key - Your workspace's ID, such as `ws_northstar`.
   * @param {Peal.GetEntitlementsBillingRequest} request
   * @param {BillingClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetEntitlementsBillingResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.billing.getEntitlements("key")
   */
  getEntitlements(
    key: string,
    request: Peal.GetEntitlementsBillingRequest = {},
    requestOptions?: BillingClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetEntitlementsBillingResponse> {
    return HttpResponsePromise.fromPromise(this.__getEntitlements(key, request, requestOptions));
  }
  private async __getEntitlements(
    key: string,
    request: Peal.GetEntitlementsBillingRequest = {},
    requestOptions?: BillingClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetEntitlementsBillingResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getEntitlementsConfig, requestOptions);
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
      .setPath('/v1/WorkspaceEntitlements/{key}')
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
        schema: getEntitlementsBillingResponseResponse,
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
    return this.client.callWithRawResponse<Peal.GetEntitlementsBillingResponse>(_request);
  }
}

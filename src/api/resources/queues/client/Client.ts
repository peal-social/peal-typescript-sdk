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
  ConfigureQueueSlotsRequest,
  configureQueueSlotsRequestRequest,
} from '../types/ConfigureQueueSlotsRequest';
import { CommandReceipt, commandReceiptResponse } from '../../../types/CommandReceipt';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { ConfigureSlotsUnprocessableEntityResponse } from '../types/ConfigureSlotsUnprocessableEntityResponse';
import {
  GetSlotsQueuesResponse,
  getSlotsQueuesResponseResponse,
} from '../types/GetSlotsQueuesResponse';
import { ConsistencyTimeoutEncoded } from '../../../types/ConsistencyTimeoutEncoded';
import { GetSlotsQueuesRequest } from './requests';

export declare namespace QueuesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Queues operations.
 * Provides methods to interact with Queues-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class QueuesClient extends BaseService {
  protected configureSlotsConfig?: Partial<BaseClientOptions>;

  protected getSlotsConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for configureSlots.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfigureSlotsConfig(config: Partial<BaseClientOptions>): this {
    this.configureSlotsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getSlots.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetSlotsConfig(config: Partial<BaseClientOptions>): this {
    this.getSlotsConfig = config;
    return this;
  }

  /**
   * Replaces the workspace's weekly queue slots. Send the full list each time. `dayOfWeek` runs from 0 (Sunday) to 6 (Saturday).
   * @param {Peal.ConfigureQueueSlotsRequest} request
   * @param {QueuesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.queues.configureSlots({
   *         input: {
   *             slots: [{
   *                 dayOfWeek: 1,
   *                 time: {}
   *             }],
   *             timeZone: "timeZone",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  configureSlots(
    request: Peal.ConfigureQueueSlotsRequest,
    requestOptions?: QueuesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__configureSlots(request, requestOptions));
  }
  private async __configureSlots(
    request: Peal.ConfigureQueueSlotsRequest,
    requestOptions?: QueuesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.configureSlotsConfig, requestOptions);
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
      .setPath('/v1/ConfigureQueueSlots')
      .setRequestSchema(configureQueueSlotsRequestRequest)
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
   * Reads the workspace's weekly publishing slots and the time zone they were saved in. Returns `null` when none were ever configured.
   * @param {string} key - Your workspace's ID, such as `ws_northstar`.
   * @param {Peal.GetSlotsQueuesRequest} request
   * @param {QueuesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetSlotsQueuesResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.queues.getSlots("key")
   */
  getSlots(
    key: string,
    request: Peal.GetSlotsQueuesRequest = {},
    requestOptions?: QueuesClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetSlotsQueuesResponse> {
    return HttpResponsePromise.fromPromise(this.__getSlots(key, request, requestOptions));
  }
  private async __getSlots(
    key: string,
    request: Peal.GetSlotsQueuesRequest = {},
    requestOptions?: QueuesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetSlotsQueuesResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getSlotsConfig, requestOptions);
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
      .setPath('/v1/WorkspaceQueueSlots/{key}')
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
        schema: getSlotsQueuesResponseResponse,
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
    return this.client.callWithRawResponse<Peal.GetSlotsQueuesResponse>(_request);
  }
}

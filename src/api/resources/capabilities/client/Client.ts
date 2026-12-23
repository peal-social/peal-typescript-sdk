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
  CapabilitiesEnvelope,
  capabilitiesEnvelopeResponse,
} from '../../../types/CapabilitiesEnvelope';

export declare namespace CapabilitiesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Capabilities operations.
 * Provides methods to interact with Capabilities-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CapabilitiesClient extends BaseService {
  protected getConfig?: Partial<BaseClientOptions>;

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
   * Lists the social and ad networks this Peal server has switched on, with the API version it uses for each.
   * @param {CapabilitiesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CapabilitiesEnvelope>} - Envelope wrapping live platform capabilities.
   *
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.capabilities.get()
   */
  get(
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): HttpResponsePromise<Peal.CapabilitiesEnvelope> {
    return HttpResponsePromise.fromPromise(this.__get(requestOptions));
  }
  private async __get(
    requestOptions?: CapabilitiesClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CapabilitiesEnvelope>> {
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
      .setPath('/v1/capabilities')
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
        schema: capabilitiesEnvelopeResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([])
      .build();
    return this.client.callWithRawResponse<Peal.CapabilitiesEnvelope>(_request);
  }
}

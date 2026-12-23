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
  OrganicAccountsAnalyticsResponse,
  organicAccountsAnalyticsResponseResponse,
} from '../../../types/OrganicAccountsAnalyticsResponse';
import { ApiBadRequestErrorEncoded } from '../../../types/ApiBadRequestErrorEncoded';
import { ApiUnauthorizedErrorEncoded } from '../../../types/ApiUnauthorizedErrorEncoded';
import { ApiForbiddenErrorEncoded } from '../../../types/ApiForbiddenErrorEncoded';
import { ApiNotFoundErrorEncoded } from '../../../types/ApiNotFoundErrorEncoded';
import { ApiConflictErrorEncoded } from '../../../types/ApiConflictErrorEncoded';
import { ApiServiceUnavailableErrorEncoded } from '../../../types/ApiServiceUnavailableErrorEncoded';
import {
  GetAnalyticsRequest,
  GetDeltaAnalyticsRequest,
  ListAccountMetricsAnalyticsRequest,
  ListPaidAdMetricsAnalyticsRequest,
  ListPostMetricsAnalyticsRequest,
} from './requests';
import {
  PaidAdsAnalyticsResponse,
  paidAdsAnalyticsResponseResponse,
} from '../../../types/PaidAdsAnalyticsResponse';
import {
  GetDeltaAnalyticsResponse,
  getDeltaAnalyticsResponseResponse,
} from '../types/GetDeltaAnalyticsResponse';
import {
  OrganicPostsAnalyticsReadyResponse,
  organicPostsAnalyticsReadyResponseResponse,
} from '../../../types/OrganicPostsAnalyticsReadyResponse';
import {
  AnalyticsBackfillPendingResponse,
  analyticsBackfillPendingResponseResponse,
} from '../../../types/AnalyticsBackfillPendingResponse';
import { GetAnalyticsResponse, getAnalyticsResponseResponse } from '../types/GetAnalyticsResponse';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { ConsistencyTimeoutEncoded } from '../../../types/ConsistencyTimeoutEncoded';

export declare namespace AnalyticsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Analytics operations.
 * Provides methods to interact with Analytics-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AnalyticsClient extends BaseService {
  protected listAccountMetricsConfig?: Partial<BaseClientOptions>;

  protected listPaidAdMetricsConfig?: Partial<BaseClientOptions>;

  protected getDeltaConfig?: Partial<BaseClientOptions>;

  protected listPostMetricsConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listAccountMetrics.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListAccountMetricsConfig(config: Partial<BaseClientOptions>): this {
    this.listAccountMetricsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for listPaidAdMetrics.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListPaidAdMetricsConfig(config: Partial<BaseClientOptions>): this {
    this.listPaidAdMetricsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getDelta.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetDeltaConfig(config: Partial<BaseClientOptions>): this {
    this.getDeltaConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for listPostMetrics.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListPostMetricsConfig(config: Partial<BaseClientOptions>): this {
    this.listPostMetricsConfig = config;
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
   * Returns followers and totals for each account. A metric the network doesn't provide is `null`.
   * @param {Peal.ListAccountMetricsAnalyticsRequest} request
   * @param {AnalyticsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.OrganicAccountsAnalyticsResponse>} - Strictly organic account-level analytics snapshots.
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
   *     await client.analytics.listAccountMetrics()
   */
  listAccountMetrics(
    request: Peal.ListAccountMetricsAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): HttpResponsePromise<Peal.OrganicAccountsAnalyticsResponse> {
    return HttpResponsePromise.fromPromise(this.__listAccountMetrics(request, requestOptions));
  }
  private async __listAccountMetrics(
    request: Peal.ListAccountMetricsAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.OrganicAccountsAnalyticsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listAccountMetricsConfig, requestOptions);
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
      .setPath('/v1/analytics/accounts')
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
        schema: organicAccountsAnalyticsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addQueryParam({
        key: 'connectionId',
        value: request.connectionId,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'platform',
        value: request.platform,
      })
      .addQueryParam({
        key: 'profileId',
        value: request.profileId,
      })
      .build();
    return this.client.callWithRawResponse<Peal.OrganicAccountsAnalyticsResponse>(_request);
  }

  /**
   * Returns daily ad results. Amounts are in the ad account's currency, in its smallest unit.
   * @param {Peal.ListPaidAdMetricsAnalyticsRequest} request
   * @param {AnalyticsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.PaidAdsAnalyticsResponse>} - Strictly paid ad campaign/adset/ad daily metrics (requires `ads:read` scope).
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
   *     await client.analytics.listPaidAdMetrics()
   */
  listPaidAdMetrics(
    request: Peal.ListPaidAdMetricsAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): HttpResponsePromise<Peal.PaidAdsAnalyticsResponse> {
    return HttpResponsePromise.fromPromise(this.__listPaidAdMetrics(request, requestOptions));
  }
  private async __listPaidAdMetrics(
    request: Peal.ListPaidAdMetricsAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.PaidAdsAnalyticsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listPaidAdMetricsConfig, requestOptions);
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
      .setPath('/v1/analytics/ads')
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
        schema: paidAdsAnalyticsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addQueryParam({
        key: 'adAccountId',
        value: request.adAccountId,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'network',
        value: request.network,
      })
      .addQueryParam({
        key: 'profileId',
        value: request.profileId,
      })
      .build();
    return this.client.callWithRawResponse<Peal.PaidAdsAnalyticsResponse>(_request);
  }

  /**
   * Returns rows added or updated since a cursor. Leave out `since` to start from the beginning. Without the `ads:read` scope, ad results are left out.
   * @param {Peal.GetDeltaAnalyticsRequest} request
   * @param {AnalyticsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetDeltaAnalyticsResponse>} - Success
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
   *     await client.analytics.getDelta()
   */
  getDelta(
    request: Peal.GetDeltaAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetDeltaAnalyticsResponse> {
    return HttpResponsePromise.fromPromise(this.__getDelta(request, requestOptions));
  }
  private async __getDelta(
    request: Peal.GetDeltaAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetDeltaAnalyticsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getDeltaConfig, requestOptions);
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
      .setPath('/v1/analytics/delta')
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
        schema: getDeltaAnalyticsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addQueryParam({
        key: 'adAccountId',
        value: request.adAccountId,
      })
      .addQueryParam({
        key: 'connectionId',
        value: request.connectionId,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'profileId',
        value: request.profileId,
      })
      .addQueryParam({
        key: 'since',
        value: request.since,
      })
      .build();
    return this.client.callWithRawResponse<Peal.GetDeltaAnalyticsResponse>(_request);
  }

  /**
   * Returns results for each post. A metric the network doesn't provide is `null`. While a new account's history loads, the response is `202`.
   * @param {Peal.ListPostMetricsAnalyticsRequest} request
   * @param {AnalyticsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.OrganicPostsAnalyticsReadyResponse>} - Strictly organic post-level analytics snapshots (unavailable metrics are null).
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
   *     await client.analytics.listPostMetrics()
   */
  listPostMetrics(
    request: Peal.ListPostMetricsAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): HttpResponsePromise<Peal.OrganicPostsAnalyticsReadyResponse> {
    return HttpResponsePromise.fromPromise(this.__listPostMetrics(request, requestOptions));
  }
  private async __listPostMetrics(
    request: Peal.ListPostMetricsAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.OrganicPostsAnalyticsReadyResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.listPostMetricsConfig, requestOptions);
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
      .setPath('/v1/analytics/posts')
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
        schema: organicPostsAnalyticsReadyResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addResponse({
        schema: analyticsBackfillPendingResponseResponse,
        contentType: ContentType.Json,
        status: 202,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addQueryParam({
        key: 'connectionId',
        value: request.connectionId,
      })
      .addQueryParam({
        key: 'cursor',
        value: request.cursor,
      })
      .addQueryParam({
        key: 'limit',
        value: request.limit,
      })
      .addQueryParam({
        key: 'platform',
        value: request.platform,
      })
      .addQueryParam({
        key: 'profileId',
        value: request.profileId,
      })
      .build();
    return this.client.callWithRawResponse<Peal.OrganicPostsAnalyticsReadyResponse>(_request);
  }

  /**
   * Returns post results and ad results for the workspace, kept separate.
   * @param {string} key - Your workspace's ID, such as `ws_northstar`.
   * @param {Peal.GetAnalyticsRequest} request
   * @param {AnalyticsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetAnalyticsResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.analytics.get("key")
   */
  get(
    key: string,
    request: Peal.GetAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetAnalyticsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(key, request, requestOptions));
  }
  private async __get(
    key: string,
    request: Peal.GetAnalyticsRequest = {},
    requestOptions?: AnalyticsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetAnalyticsResponse>> {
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
      .setPath('/v1/WorkspaceAnalytics/{key}')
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
        schema: getAnalyticsResponseResponse,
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
    return this.client.callWithRawResponse<Peal.GetAnalyticsResponse>(_request);
  }
}

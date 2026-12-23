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
  CreateReviewBatchRequest,
  createReviewBatchRequestRequest,
} from '../types/CreateReviewBatchRequest';
import {
  CreateReviewBatchResponse,
  createReviewBatchResponseResponse,
} from '../../../types/CreateReviewBatchResponse';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { CreateBatchUnprocessableEntityResponse } from '../types/CreateBatchUnprocessableEntityResponse';
import {
  RecordReviewDecisionRequest,
  recordReviewDecisionRequestRequest,
} from '../types/RecordReviewDecisionRequest';
import { CommandReceipt, commandReceiptResponse } from '../../../types/CommandReceipt';
import { RecordDecisionUnprocessableEntityResponse } from '../types/RecordDecisionUnprocessableEntityResponse';
import {
  RevokeReviewBatchRequest,
  revokeReviewBatchRequestRequest,
} from '../types/RevokeReviewBatchRequest';
import { RevokeBatchUnprocessableEntityResponse } from '../types/RevokeBatchUnprocessableEntityResponse';
import { GetReviewsResponse, getReviewsResponseResponse } from '../types/GetReviewsResponse';
import { ConsistencyTimeoutEncoded } from '../../../types/ConsistencyTimeoutEncoded';
import { GetReviewsRequest } from './requests';

export declare namespace ReviewsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Reviews operations.
 * Provides methods to interact with Reviews-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class ReviewsClient extends BaseService {
  protected createBatchConfig?: Partial<BaseClientOptions>;

  protected recordDecisionConfig?: Partial<BaseClientOptions>;

  protected revokeBatchConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for createBatch.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateBatchConfig(config: Partial<BaseClientOptions>): this {
    this.createBatchConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for recordDecision.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRecordDecisionConfig(config: Partial<BaseClientOptions>): this {
    this.recordDecisionConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revokeBatch.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeBatchConfig(config: Partial<BaseClientOptions>): this {
    this.revokeBatchConfig = config;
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
   * Groups posts into a review link that a client can open without an account. You choose the link's secret token and send its SHA-256 hash as `tokenDigest`. The link is `https://app.peal.social/review/` followed by the token.
   * @param {Peal.CreateReviewBatchRequest} request
   * @param {ReviewsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CreateReviewBatchResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.reviews.createBatch({
   *         input: {
   *             expiresAt: "expiresAt",
   *             postIds: ["postIds"],
   *             reviewBatchId: "reviewBatchId",
   *             title: "title",
   *             tokenDigest: "tokenDigest",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  createBatch(
    request: Peal.CreateReviewBatchRequest,
    requestOptions?: ReviewsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CreateReviewBatchResponse> {
    return HttpResponsePromise.fromPromise(this.__createBatch(request, requestOptions));
  }
  private async __createBatch(
    request: Peal.CreateReviewBatchRequest,
    requestOptions?: ReviewsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CreateReviewBatchResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createBatchConfig, requestOptions);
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
      .setPath('/v1/CreateReviewBatch')
      .setRequestSchema(createReviewBatchRequestRequest)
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
        schema: createReviewBatchResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CreateReviewBatchResponse>(_request);
  }

  /**
   * Records whether a reviewer approved a post in a batch or asked for changes. The post itself doesn't change.
   * @param {Peal.RecordReviewDecisionRequest} request
   * @param {ReviewsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.reviews.recordDecision({
   *         input: {
   *             comment: "comment",
   *             decision: "approved",
   *             postId: "postId",
   *             reviewBatchId: "reviewBatchId",
   *             reviewerName: "reviewerName",
   *             tokenDigest: "tokenDigest"
   *         }
   *     })
   */
  recordDecision(
    request: Peal.RecordReviewDecisionRequest,
    requestOptions?: ReviewsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__recordDecision(request, requestOptions));
  }
  private async __recordDecision(
    request: Peal.RecordReviewDecisionRequest,
    requestOptions?: ReviewsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.recordDecisionConfig, requestOptions);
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
      .setPath('/v1/RecordReviewDecision')
      .setRequestSchema(recordReviewDecisionRequestRequest)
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
   * Turns off a client review link. Decisions already made are kept.
   * @param {Peal.RevokeReviewBatchRequest} request
   * @param {ReviewsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.reviews.revokeBatch({
   *         input: {
   *             reviewBatchId: "reviewBatchId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revokeBatch(
    request: Peal.RevokeReviewBatchRequest,
    requestOptions?: ReviewsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revokeBatch(request, requestOptions));
  }
  private async __revokeBatch(
    request: Peal.RevokeReviewBatchRequest,
    requestOptions?: ReviewsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.revokeBatchConfig, requestOptions);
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
      .setPath('/v1/RevokeReviewBatch')
      .setRequestSchema(revokeReviewBatchRequestRequest)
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
   * Returns review batches with how many posts have been decided.
   * @param {string} key - Your workspace's ID, such as `ws_northstar`.
   * @param {Peal.GetReviewsRequest} request
   * @param {ReviewsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetReviewsResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.reviews.get("key")
   */
  get(
    key: string,
    request: Peal.GetReviewsRequest = {},
    requestOptions?: ReviewsClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetReviewsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(key, request, requestOptions));
  }
  private async __get(
    key: string,
    request: Peal.GetReviewsRequest = {},
    requestOptions?: ReviewsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetReviewsResponse>> {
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
      .setPath('/v1/WorkspaceReviews/{key}')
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
        schema: getReviewsResponseResponse,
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
    return this.client.callWithRawResponse<Peal.GetReviewsResponse>(_request);
  }
}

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
import { CancelPostRequest, cancelPostRequestRequest } from '../types/CancelPostRequest';
import { CommandReceipt, commandReceiptResponse } from '../../../types/CommandReceipt';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { CancelUnprocessableEntityResponse } from '../types/CancelUnprocessableEntityResponse';
import { CreatePostRequest, createPostRequestRequest } from '../types/CreatePostRequest';
import { CreatePostResponse, createPostResponseResponse } from '../../../types/CreatePostResponse';
import { CreateUnprocessableEntityResponse1 } from '../types/CreateUnprocessableEntityResponse1';
import {
  RetryTargetPostsResponse,
  retryTargetPostsResponseResponse,
} from '../types/RetryTargetPostsResponse';
import { ApiBadRequestErrorEncoded } from '../../../types/ApiBadRequestErrorEncoded';
import { ApiUnauthorizedErrorEncoded } from '../../../types/ApiUnauthorizedErrorEncoded';
import { ApiForbiddenErrorEncoded } from '../../../types/ApiForbiddenErrorEncoded';
import { ApiNotFoundErrorEncoded } from '../../../types/ApiNotFoundErrorEncoded';
import { ApiConflictErrorEncoded } from '../../../types/ApiConflictErrorEncoded';
import { ApiServiceUnavailableErrorEncoded } from '../../../types/ApiServiceUnavailableErrorEncoded';
import { GetPostsRequest, RetryTargetPostsRequest, WatchPostsRequest } from './requests';
import { ValidatePostRequest, validatePostRequestRequest } from '../types/ValidatePostRequest';
import {
  ValidatePostsResponse,
  validatePostsResponseResponse,
} from '../types/ValidatePostsResponse';
import { ReviewPostRequest, reviewPostRequestRequest } from '../types/ReviewPostRequest';
import { ReviewForbiddenResponse } from '../types/ReviewForbiddenResponse';
import { ReviewUnprocessableEntityResponse } from '../types/ReviewUnprocessableEntityResponse';
import { SchedulePostRequest, schedulePostRequestRequest } from '../types/SchedulePostRequest';
import { ScheduleForbiddenResponse } from '../types/ScheduleForbiddenResponse';
import { ScheduleUnprocessableEntityResponse } from '../types/ScheduleUnprocessableEntityResponse';
import {
  SubmitPostForReviewRequest,
  submitPostForReviewRequestRequest,
} from '../types/SubmitPostForReviewRequest';
import { SubmitForReviewUnprocessableEntityResponse } from '../types/SubmitForReviewUnprocessableEntityResponse';
import { UpdatePostRequest, updatePostRequestRequest } from '../types/UpdatePostRequest';
import { UpdateUnprocessableEntityResponse } from '../types/UpdateUnprocessableEntityResponse';
import { GetPostsResponse, getPostsResponseResponse } from '../types/GetPostsResponse';
import { ConsistencyTimeoutEncoded } from '../../../types/ConsistencyTimeoutEncoded';
import { WatchPostsResponse, watchPostsResponseResponse } from '../types/WatchPostsResponse';

export declare namespace PostsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Posts operations.
 * Provides methods to interact with Posts-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PostsClient extends BaseService {
  protected cancelConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected retryTargetConfig?: Partial<BaseClientOptions>;

  protected validateConfig?: Partial<BaseClientOptions>;

  protected reviewConfig?: Partial<BaseClientOptions>;

  protected scheduleConfig?: Partial<BaseClientOptions>;

  protected submitForReviewConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected watchConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for cancel.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelConfig(config: Partial<BaseClientOptions>): this {
    this.cancelConfig = config;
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
   * Sets method-level configuration for retryTarget.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRetryTargetConfig(config: Partial<BaseClientOptions>): this {
    this.retryTargetConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for validate.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setValidateConfig(config: Partial<BaseClientOptions>): this {
    this.validateConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for review.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setReviewConfig(config: Partial<BaseClientOptions>): this {
    this.reviewConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for schedule.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setScheduleConfig(config: Partial<BaseClientOptions>): this {
    this.scheduleConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for submitForReview.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSubmitForReviewConfig(config: Partial<BaseClientOptions>): this {
    this.submitForReviewConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for update.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setUpdateConfig(config: Partial<BaseClientOptions>): this {
    this.updateConfig = config;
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
   * Cancels a post that hasn't been published. It can't be undone, and it fails once publishing has started.
   * @param {Peal.CancelPostRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.posts.cancel({
   *         input: {
   *             postId: "postId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  cancel(
    request: Peal.CancelPostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__cancel(request, requestOptions));
  }
  private async __cancel(
    request: Peal.CancelPostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.cancelConfig, requestOptions);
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
      .setPath('/v1/CancelPost')
      .setRequestSchema(cancelPostRequestRequest)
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
   * Saves a new draft for one or more networks. It doesn't check the content, so call the validate endpoint before you schedule.
   * @param {Peal.CreatePostRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CreatePostResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.posts.create({
   *         input: {
   *             idempotencyKey: "idempotencyKey",
   *             parts: [{
   *                 mediaIds: ["mediaIds"],
   *                 text: "text"
   *             }],
   *             postId: "postId",
   *             targets: [{
   *                 platform: "linkedin",
   *                 socialAccountId: "socialAccountId",
   *                 targetId: "targetId"
   *             }],
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  create(
    request: Peal.CreatePostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CreatePostResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: Peal.CreatePostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CreatePostResponse>> {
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
      .setPath('/v1/CreatePost')
      .setRequestSchema(createPostRequestRequest)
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
        schema: createPostResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CreatePostResponse>(_request);
  }

  /**
   * Publishes again to a target that failed. Targets that are already live are left alone.
   * @param {Peal.RetryTargetPostsRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.RetryTargetPostsResponse>} - Success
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
   *     await client.posts.retryTarget({
   *         postId: "postId",
   *         targetId: "targetId"
   *     })
   */
  retryTarget(
    request: Peal.RetryTargetPostsRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Peal.RetryTargetPostsResponse> {
    return HttpResponsePromise.fromPromise(this.__retryTarget(request, requestOptions));
  }
  private async __retryTarget(
    request: Peal.RetryTargetPostsRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.RetryTargetPostsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.retryTargetConfig, requestOptions);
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
      .setPath('/v1/posts/{postId}/targets/{targetId}/retry')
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
        schema: retryTargetPostsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addPathParam({
        key: 'postId',
        value: request.postId,
      })
      .addPathParam({
        key: 'targetId',
        value: request.targetId,
      })
      .build();
    return this.client.callWithRawResponse<Peal.RetryTargetPostsResponse>(_request);
  }

  /**
   * Checks text and media against each network's rules without saving anything. `issues` would stop the post from publishing; `warnings` wouldn't.
   * @param {Peal.ValidatePostRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ValidatePostsResponse>} - Success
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
   *     await client.posts.validate({
   *         parts: [{
   *             text: "text"
   *         }],
   *         targets: [{
   *             platform: "linkedin",
   *             targetId: "targetId"
   *         }]
   *     })
   */
  validate(
    request: Peal.ValidatePostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Peal.ValidatePostsResponse> {
    return HttpResponsePromise.fromPromise(this.__validate(request, requestOptions));
  }
  private async __validate(
    request: Peal.ValidatePostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ValidatePostsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.validateConfig, requestOptions);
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
      .setPath('/v1/posts/validate')
      .setRequestSchema(validatePostRequestRequest)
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
        schema: validatePostsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ValidatePostsResponse>(_request);
  }

  /**
   * Approves a post, or sends it back to draft with a comment.
   * @param {Peal.ReviewPostRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.posts.review({
   *         input: {
   *             comment: "comment",
   *             decision: "approved",
   *             postId: "postId",
   *             reviewerName: "reviewerName",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  review(
    request: Peal.ReviewPostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__review(request, requestOptions));
  }
  private async __review(
    request: Peal.ReviewPostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.reviewConfig, requestOptions);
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
      .setPath('/v1/ReviewPost')
      .setRequestSchema(reviewPostRequestRequest)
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
   * Sets when a post publishes, in UTC. Use the current time to publish as soon as possible. YouTube posts from an agent or an API key need a person's approval first.
   * @param {Peal.SchedulePostRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.posts.schedule({
   *         input: {
   *             postId: "postId",
   *             scheduledAt: "scheduledAt",
   *             timeZone: "timeZone",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  schedule(
    request: Peal.SchedulePostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__schedule(request, requestOptions));
  }
  private async __schedule(
    request: Peal.SchedulePostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.scheduleConfig, requestOptions);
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
      .setPath('/v1/SchedulePost')
      .setRequestSchema(schedulePostRequestRequest)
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
   * Asks an owner or approver to review a draft.
   * @param {Peal.SubmitPostForReviewRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.posts.submitForReview({
   *         input: {
   *             postId: "postId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  submitForReview(
    request: Peal.SubmitPostForReviewRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__submitForReview(request, requestOptions));
  }
  private async __submitForReview(
    request: Peal.SubmitPostForReviewRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.submitForReviewConfig, requestOptions);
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
      .setPath('/v1/SubmitPostForReview')
      .setRequestSchema(submitPostForReviewRequestRequest)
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
   * Replaces a post's text, media, and targets. A scheduled or approved post goes back to draft.
   * @param {Peal.UpdatePostRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.posts.update({
   *         input: {
   *             parts: [{
   *                 mediaIds: ["mediaIds"],
   *                 text: "text"
   *             }],
   *             postId: "postId",
   *             targets: [{
   *                 platform: "linkedin",
   *                 socialAccountId: "socialAccountId",
   *                 targetId: "targetId"
   *             }],
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  update(
    request: Peal.UpdatePostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__update(request, requestOptions));
  }
  private async __update(
    request: Peal.UpdatePostRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.updateConfig, requestOptions);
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
      .setPath('/v1/UpdatePost')
      .setRequestSchema(updatePostRequestRequest)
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
   * Returns every post in the workspace with its status and targets.
   * @param {Peal.GetPostsRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetPostsResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.posts.get({
   *         key: "key"
   *     })
   */
  get(
    request: Peal.GetPostsRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetPostsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: Peal.GetPostsRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetPostsResponse>> {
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
      .setPath('/v1/WorkspacePosts/{key}')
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
        schema: getPostsResponseResponse,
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
    return this.client.callWithRawResponse<Peal.GetPostsResponse>(_request);
  }

  /**
   * Sends the current posts, then again whenever one changes status.
   * @param {WatchPostsRequest} request
   * @param {PostsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<WatchPostsResponse>>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.posts.watch({
   *         key: "key"
   *     })
   */
  public watch(
    request: WatchPostsRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): HttpResponsePromise<Stream<WatchPostsResponse>> {
    return HttpResponsePromise.fromPromise(this.__watch(request, requestOptions));
  }
  private async __watch(
    request: WatchPostsRequest,
    requestOptions?: PostsClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<WatchPostsResponse>>> {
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
      .setPath('/v1/WorkspacePosts/{key}/watch')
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
        schema: watchPostsResponseResponse,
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
    return this.client.openStream<WatchPostsResponse>(_request);
  }
}

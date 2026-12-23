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
  DeleteMediaAssetRequest,
  deleteMediaAssetRequestRequest,
} from '../types/DeleteMediaAssetRequest';
import { CommandReceipt, commandReceiptResponse } from '../../../types/CommandReceipt';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { DeleteUnprocessableEntityResponse } from '../types/DeleteUnprocessableEntityResponse';
import {
  MarkMediaReadyRequest,
  markMediaReadyRequestRequest,
} from '../types/MarkMediaReadyRequest';
import { MarkReadyUnprocessableEntityResponse } from '../types/MarkReadyUnprocessableEntityResponse';
import {
  IngestMediaFromUrlRequest,
  ingestMediaFromUrlRequestRequest,
} from '../types/IngestMediaFromUrlRequest';
import { FromUrlMediaResponse, fromUrlMediaResponseResponse } from '../types/FromUrlMediaResponse';
import { ApiBadRequestErrorEncoded } from '../../../types/ApiBadRequestErrorEncoded';
import { ApiUnauthorizedErrorEncoded } from '../../../types/ApiUnauthorizedErrorEncoded';
import { ApiForbiddenErrorEncoded } from '../../../types/ApiForbiddenErrorEncoded';
import { ApiNotFoundErrorEncoded } from '../../../types/ApiNotFoundErrorEncoded';
import { ApiConflictErrorEncoded } from '../../../types/ApiConflictErrorEncoded';
import { ApiServiceUnavailableErrorEncoded } from '../../../types/ApiServiceUnavailableErrorEncoded';
import {
  InitiateMediaUploadRequest,
  initiateMediaUploadRequestRequest,
} from '../types/InitiateMediaUploadRequest';
import {
  InitiateUploadMediaResponse,
  initiateUploadMediaResponseResponse,
} from '../types/InitiateUploadMediaResponse';
import {
  AbortUploadMediaResponse,
  abortUploadMediaResponseResponse,
} from '../types/AbortUploadMediaResponse';
import {
  AbortUploadMediaRequest,
  CompleteMediaUploadRequest,
  ResignMediaPartsRequest,
} from './requests';
import { completeMediaUploadRequestRequest } from '../types/CompleteMediaUploadRequest';
import {
  CompleteUploadMediaResponse,
  completeUploadMediaResponseResponse,
} from '../types/CompleteUploadMediaResponse';
import { resignMediaPartsRequestRequest } from '../types/ResignMediaPartsRequest';
import {
  ResignUploadPartsMediaResponse,
  resignUploadPartsMediaResponseResponse,
} from '../types/ResignUploadPartsMediaResponse';
import {
  ReserveMediaUploadRequest,
  reserveMediaUploadRequestRequest,
} from '../types/ReserveMediaUploadRequest';
import {
  ReserveMediaUploadResponse,
  reserveMediaUploadResponseResponse,
} from '../../../types/ReserveMediaUploadResponse';
import { ReserveUploadUnprocessableEntityResponse } from '../types/ReserveUploadUnprocessableEntityResponse';

export declare namespace MediaClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Media operations.
 * Provides methods to interact with Media-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class MediaClient extends BaseService {
  protected deleteConfig?: Partial<BaseClientOptions>;

  protected markReadyConfig?: Partial<BaseClientOptions>;

  protected fromUrlConfig?: Partial<BaseClientOptions>;

  protected initiateUploadConfig?: Partial<BaseClientOptions>;

  protected abortUploadConfig?: Partial<BaseClientOptions>;

  protected completeUploadConfig?: Partial<BaseClientOptions>;

  protected resignUploadPartsConfig?: Partial<BaseClientOptions>;

  protected reserveUploadConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for delete.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDeleteConfig(config: Partial<BaseClientOptions>): this {
    this.deleteConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for markReady.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setMarkReadyConfig(config: Partial<BaseClientOptions>): this {
    this.markReadyConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for fromUrl.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setFromUrlConfig(config: Partial<BaseClientOptions>): this {
    this.fromUrlConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for initiateUpload.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setInitiateUploadConfig(config: Partial<BaseClientOptions>): this {
    this.initiateUploadConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for abortUpload.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAbortUploadConfig(config: Partial<BaseClientOptions>): this {
    this.abortUploadConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for completeUpload.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCompleteUploadConfig(config: Partial<BaseClientOptions>): this {
    this.completeUploadConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for resignUploadParts.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setResignUploadPartsConfig(config: Partial<BaseClientOptions>): this {
    this.resignUploadPartsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for reserveUpload.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setReserveUploadConfig(config: Partial<BaseClientOptions>): this {
    this.reserveUploadConfig = config;
    return this;
  }

  /**
   * Deletes a file from the media library.
   * @param {Peal.DeleteMediaAssetRequest} request
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.media.delete({
   *         input: {
   *             mediaId: "mediaId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  delete(
    request: Peal.DeleteMediaAssetRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__delete(request, requestOptions));
  }
  private async __delete(
    request: Peal.DeleteMediaAssetRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.deleteConfig, requestOptions);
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
      .setPath('/v1/DeleteMediaAsset')
      .setRequestSchema(deleteMediaAssetRequestRequest)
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
   * Marks a reserved file as uploaded and records its size and dimensions. Most integrations should finish uploads with the complete endpoint instead.
   * @param {Peal.MarkMediaReadyRequest} request
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.media.markReady({
   *         input: {
   *             byteSize: 1,
   *             durationMs: 1,
   *             height: 1,
   *             mediaId: "mediaId",
   *             sha256: "sha256",
   *             width: 1,
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  markReady(
    request: Peal.MarkMediaReadyRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__markReady(request, requestOptions));
  }
  private async __markReady(
    request: Peal.MarkMediaReadyRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.markReadyConfig, requestOptions);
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
      .setPath('/v1/MarkMediaReady')
      .setRequestSchema(markMediaReadyRequestRequest)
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
   * Adds a file that's already online. The address has to be public, use HTTPS, and stay available until the post is published.
   * @param {Peal.IngestMediaFromUrlRequest} request
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.FromUrlMediaResponse>} - Success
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
   *     await client.media.fromUrl({
   *         fileName: "fileName",
   *         sourceUrl: "sourceUrl"
   *     })
   */
  fromUrl(
    request: Peal.IngestMediaFromUrlRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<Peal.FromUrlMediaResponse> {
    return HttpResponsePromise.fromPromise(this.__fromUrl(request, requestOptions));
  }
  private async __fromUrl(
    request: Peal.IngestMediaFromUrlRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.FromUrlMediaResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.fromUrlConfig, requestOptions);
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
      .setPath('/v1/media/from-url')
      .setRequestSchema(ingestMediaFromUrlRequestRequest)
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
        schema: fromUrlMediaResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.FromUrlMediaResponse>(_request);
  }

  /**
   * Returns an address to send your file to. Files over 90 MB are split into parts.
   * @param {Peal.InitiateMediaUploadRequest} request
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.InitiateUploadMediaResponse>} - Success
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
   *     await client.media.initiateUpload({
   *         byteSize: 1,
   *         fileName: "fileName",
   *         mimeType: "image/gif"
   *     })
   */
  initiateUpload(
    request: Peal.InitiateMediaUploadRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<Peal.InitiateUploadMediaResponse> {
    return HttpResponsePromise.fromPromise(this.__initiateUpload(request, requestOptions));
  }
  private async __initiateUpload(
    request: Peal.InitiateMediaUploadRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.InitiateUploadMediaResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.initiateUploadConfig, requestOptions);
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
      .setPath('/v1/media/uploads')
      .setRequestSchema(initiateMediaUploadRequestRequest)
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
        schema: initiateUploadMediaResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.InitiateUploadMediaResponse>(_request);
  }

  /**
   * Stops an unfinished upload and removes the parts you've already sent.
   * @param {Peal.AbortUploadMediaRequest} request
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.AbortUploadMediaResponse>} - Success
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
   *     await client.media.abortUpload({
   *         mediaId: "mediaId"
   *     })
   */
  abortUpload(
    request: Peal.AbortUploadMediaRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<Peal.AbortUploadMediaResponse> {
    return HttpResponsePromise.fromPromise(this.__abortUpload(request, requestOptions));
  }
  private async __abortUpload(
    request: Peal.AbortUploadMediaRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.AbortUploadMediaResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.abortUploadConfig, requestOptions);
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
      .setMethod('DELETE')
      .setPath('/v1/media/uploads/{mediaId}')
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
        schema: abortUploadMediaResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addPathParam({
        key: 'mediaId',
        value: request.mediaId,
      })
      .build();
    return this.client.callWithRawResponse<Peal.AbortUploadMediaResponse>(_request);
  }

  /**
   * Marks the file as ready to use in posts. For a file sent in parts, include each part's `etag`.
   * @param {Peal.CompleteMediaUploadRequest} request
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CompleteUploadMediaResponse>} - Success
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
   *     await client.media.completeUpload({
   *         mediaId: "mediaId"
   *     })
   */
  completeUpload(
    request: Peal.CompleteMediaUploadRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<Peal.CompleteUploadMediaResponse> {
    return HttpResponsePromise.fromPromise(this.__completeUpload(request, requestOptions));
  }
  private async __completeUpload(
    request: Peal.CompleteMediaUploadRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CompleteUploadMediaResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.completeUploadConfig, requestOptions);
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
      .setPath('/v1/media/uploads/{mediaId}/complete')
      .setRequestSchema(completeMediaUploadRequestRequest)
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
        schema: completeUploadMediaResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addPathParam({
        key: 'mediaId',
        value: request.mediaId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ parts: request.parts, sha256: request.sha256 })
      .build();
    return this.client.callWithRawResponse<Peal.CompleteUploadMediaResponse>(_request);
  }

  /**
   * Returns new addresses for parts of a large upload whose addresses have expired.
   * @param {Peal.ResignMediaPartsRequest} request
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ResignUploadPartsMediaResponse>} - Success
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
   *     await client.media.resignUploadParts({
   *         mediaId: "mediaId",
   *         partNumbers: [1]
   *     })
   */
  resignUploadParts(
    request: Peal.ResignMediaPartsRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<Peal.ResignUploadPartsMediaResponse> {
    return HttpResponsePromise.fromPromise(this.__resignUploadParts(request, requestOptions));
  }
  private async __resignUploadParts(
    request: Peal.ResignMediaPartsRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ResignUploadPartsMediaResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.resignUploadPartsConfig, requestOptions);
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
      .setPath('/v1/media/uploads/{mediaId}/parts/resign')
      .setRequestSchema(resignMediaPartsRequestRequest)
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
        schema: resignUploadPartsMediaResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addPathParam({
        key: 'mediaId',
        value: request.mediaId,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody({ partNumbers: request.partNumbers })
      .build();
    return this.client.callWithRawResponse<Peal.ResignUploadPartsMediaResponse>(_request);
  }

  /**
   * Registers a file before it's uploaded. Most integrations should start uploads with the uploads endpoint instead, which also returns an address to send the file to.
   * @param {Peal.ReserveMediaUploadRequest} request
   * @param {MediaClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ReserveMediaUploadResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.media.reserveUpload({
   *         input: {
   *             byteSize: 1,
   *             contentType: "image/gif",
   *             fileName: "fileName",
   *             mediaId: "mediaId",
   *             storageKey: "storageKey",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  reserveUpload(
    request: Peal.ReserveMediaUploadRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): HttpResponsePromise<Peal.ReserveMediaUploadResponse> {
    return HttpResponsePromise.fromPromise(this.__reserveUpload(request, requestOptions));
  }
  private async __reserveUpload(
    request: Peal.ReserveMediaUploadRequest,
    requestOptions?: MediaClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ReserveMediaUploadResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.reserveUploadConfig, requestOptions);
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
      .setPath('/v1/ReserveMediaUpload')
      .setRequestSchema(reserveMediaUploadRequestRequest)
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
        schema: reserveMediaUploadResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ReserveMediaUploadResponse>(_request);
  }
}

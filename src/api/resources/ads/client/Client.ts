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
  ProposeChangeSheetRequest,
  proposeChangeSheetRequestRequest,
} from '../types/ProposeChangeSheetRequest';
import {
  ProposeChangeSheetAdsResponse,
  proposeChangeSheetAdsResponseResponse,
} from '../types/ProposeChangeSheetAdsResponse';
import { ApiBadRequestErrorEncoded } from '../../../types/ApiBadRequestErrorEncoded';
import { ApiUnauthorizedErrorEncoded } from '../../../types/ApiUnauthorizedErrorEncoded';
import { ApiForbiddenErrorEncoded } from '../../../types/ApiForbiddenErrorEncoded';
import { ApiNotFoundErrorEncoded } from '../../../types/ApiNotFoundErrorEncoded';
import { ApiConflictErrorEncoded } from '../../../types/ApiConflictErrorEncoded';
import { ApiServiceUnavailableErrorEncoded } from '../../../types/ApiServiceUnavailableErrorEncoded';
import {
  GetChangeSheetAdsResponse,
  getChangeSheetAdsResponseResponse,
} from '../types/GetChangeSheetAdsResponse';
import { GetAdsRequest, GetChangeSheetAdsRequest, WatchAdsRequest } from './requests';
import {
  ApproveAdChangeRequest,
  approveAdChangeRequestRequest,
} from '../types/ApproveAdChangeRequest';
import { CommandReceipt, commandReceiptResponse } from '../../../types/CommandReceipt';
import { NotSignedInEncoded } from '../../../types/NotSignedInEncoded';
import { ApproveChangeForbiddenResponse } from '../types/ApproveChangeForbiddenResponse';
import { ApproveChangeUnprocessableEntityResponse } from '../types/ApproveChangeUnprocessableEntityResponse';
import {
  ConfigureAdAccountWritesRequest,
  configureAdAccountWritesRequestRequest,
} from '../types/ConfigureAdAccountWritesRequest';
import { ConfigureWritesForbiddenResponse } from '../types/ConfigureWritesForbiddenResponse';
import { ConfigureWritesUnprocessableEntityResponse } from '../types/ConfigureWritesUnprocessableEntityResponse';
import {
  ConnectAdAccountRequest,
  connectAdAccountRequestRequest,
} from '../types/ConnectAdAccountRequest';
import {
  ConnectAdAccountResponse,
  connectAdAccountResponseResponse,
} from '../../../types/ConnectAdAccountResponse';
import { ForbiddenEncoded } from '../../../types/ForbiddenEncoded';
import { ConnectAccountUnprocessableEntityResponse } from '../types/ConnectAccountUnprocessableEntityResponse';
import {
  DisconnectAdAccountRequest,
  disconnectAdAccountRequestRequest,
} from '../types/DisconnectAdAccountRequest';
import { DisconnectAccountForbiddenResponse } from '../types/DisconnectAccountForbiddenResponse';
import { DisconnectAccountUnprocessableEntityResponse } from '../types/DisconnectAccountUnprocessableEntityResponse';
import {
  ProposeAdChangeRequest,
  proposeAdChangeRequestRequest,
} from '../types/ProposeAdChangeRequest';
import {
  ProposeAdChangeResponse,
  proposeAdChangeResponseResponse,
} from '../../../types/ProposeAdChangeResponse';
import { ProposeChangeUnprocessableEntityResponse } from '../types/ProposeChangeUnprocessableEntityResponse';
import {
  RejectAdChangeRequest,
  rejectAdChangeRequestRequest,
} from '../types/RejectAdChangeRequest';
import { RejectChangeForbiddenResponse } from '../types/RejectChangeForbiddenResponse';
import { RejectChangeUnprocessableEntityResponse } from '../types/RejectChangeUnprocessableEntityResponse';
import {
  RollbackAdChangeRequest,
  rollbackAdChangeRequestRequest,
} from '../types/RollbackAdChangeRequest';
import { RollbackChangeForbiddenResponse } from '../types/RollbackChangeForbiddenResponse';
import { RollbackChangeUnprocessableEntityResponse } from '../types/RollbackChangeUnprocessableEntityResponse';
import { GetAdsResponse, getAdsResponseResponse } from '../types/GetAdsResponse';
import { ConsistencyTimeoutEncoded } from '../../../types/ConsistencyTimeoutEncoded';
import { WatchAdsResponse, watchAdsResponseResponse } from '../types/WatchAdsResponse';

export declare namespace AdsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Ads operations.
 * Provides methods to interact with Ads-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class AdsClient extends BaseService {
  protected proposeChangeSheetConfig?: Partial<BaseClientOptions>;

  protected getChangeSheetConfig?: Partial<BaseClientOptions>;

  protected approveChangeConfig?: Partial<BaseClientOptions>;

  protected configureWritesConfig?: Partial<BaseClientOptions>;

  protected connectAccountConfig?: Partial<BaseClientOptions>;

  protected disconnectAccountConfig?: Partial<BaseClientOptions>;

  protected proposeChangeConfig?: Partial<BaseClientOptions>;

  protected rejectChangeConfig?: Partial<BaseClientOptions>;

  protected rollbackChangeConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected watchConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for proposeChangeSheet.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setProposeChangeSheetConfig(config: Partial<BaseClientOptions>): this {
    this.proposeChangeSheetConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getChangeSheet.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetChangeSheetConfig(config: Partial<BaseClientOptions>): this {
    this.getChangeSheetConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for approveChange.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setApproveChangeConfig(config: Partial<BaseClientOptions>): this {
    this.approveChangeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for configureWrites.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfigureWritesConfig(config: Partial<BaseClientOptions>): this {
    this.configureWritesConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for connectAccount.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConnectAccountConfig(config: Partial<BaseClientOptions>): this {
    this.connectAccountConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for disconnectAccount.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDisconnectAccountConfig(config: Partial<BaseClientOptions>): this {
    this.disconnectAccountConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for proposeChange.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setProposeChangeConfig(config: Partial<BaseClientOptions>): this {
    this.proposeChangeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for rejectChange.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRejectChangeConfig(config: Partial<BaseClientOptions>): this {
    this.rejectChangeConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for rollbackChange.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRollbackChangeConfig(config: Partial<BaseClientOptions>): this {
    this.rollbackChangeConfig = config;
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
   * Proposes an ad change that waits for an owner's approval. A budget change of more than 50% is refused by default, and more than 20% adds a warning.
   * @param {Peal.ProposeChangeSheetRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ProposeChangeSheetAdsResponse>} - Success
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
   *     await client.ads.proposeChangeSheet({
   *         adAccountId: "adAccountId",
   *         currency: "currency",
   *         currentValue: "currentValue",
   *         field: "field",
   *         kind: "pauseCampaign",
   *         network: "meta",
   *         proposedValue: "proposedValue",
   *         rationale: "rationale",
   *         targetRef: "targetRef"
   *     })
   */
  proposeChangeSheet(
    request: Peal.ProposeChangeSheetRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.ProposeChangeSheetAdsResponse> {
    return HttpResponsePromise.fromPromise(this.__proposeChangeSheet(request, requestOptions));
  }
  private async __proposeChangeSheet(
    request: Peal.ProposeChangeSheetRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ProposeChangeSheetAdsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.proposeChangeSheetConfig, requestOptions);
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
      .setPath('/v1/ads/change-sheets')
      .setRequestSchema(proposeChangeSheetRequestRequest)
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
        schema: proposeChangeSheetAdsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ProposeChangeSheetAdsResponse>(_request);
  }

  /**
   * Returns a proposed ad change and its status.
   * @param {Peal.GetChangeSheetAdsRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetChangeSheetAdsResponse>} - Success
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
   *     await client.ads.getChangeSheet({
   *         changeSheetId: "changeSheetId"
   *     })
   */
  getChangeSheet(
    request: Peal.GetChangeSheetAdsRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetChangeSheetAdsResponse> {
    return HttpResponsePromise.fromPromise(this.__getChangeSheet(request, requestOptions));
  }
  private async __getChangeSheet(
    request: Peal.GetChangeSheetAdsRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetChangeSheetAdsResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getChangeSheetConfig, requestOptions);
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
      .setPath('/v1/ads/change-sheets/{changeSheetId}')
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
        schema: getChangeSheetAdsResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([400, 401, 403, 404, 409, 503])
      .addPathParam({
        key: 'changeSheetId',
        value: request.changeSheetId,
      })
      .build();
    return this.client.callWithRawResponse<Peal.GetChangeSheetAdsResponse>(_request);
  }

  /**
   * Approves a proposed ad change. Peal checks it against the account's limits, applies it, and confirms it on the ad network.
   * @param {Peal.ApproveAdChangeRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.ads.approveChange({
   *         input: {
   *             adAccountId: "adAccountId",
   *             proposalId: "proposalId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  approveChange(
    request: Peal.ApproveAdChangeRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__approveChange(request, requestOptions));
  }
  private async __approveChange(
    request: Peal.ApproveAdChangeRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.approveChangeConfig, requestOptions);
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
      .setPath('/v1/ApproveAdChange')
      .setRequestSchema(approveAdChangeRequestRequest)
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
   * Allows or blocks approved changes on an ad account, and sets its daily cap and monthly ceiling.
   * @param {Peal.ConfigureAdAccountWritesRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.ads.configureWrites({
   *         input: {
   *             adAccountId: "adAccountId",
   *             dailyBudgetCapCents: 1,
   *             enableWrites: true,
   *             monthlySpendCeilingCents: 1,
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  configureWrites(
    request: Peal.ConfigureAdAccountWritesRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__configureWrites(request, requestOptions));
  }
  private async __configureWrites(
    request: Peal.ConfigureAdAccountWritesRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.configureWritesConfig, requestOptions);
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
      .setPath('/v1/ConfigureAdAccountWrites')
      .setRequestSchema(configureAdAccountWritesRequestRequest)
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
   * Adds an ad account, which starts as read-only. The Peal app calls this for you after sign-in on the ad network.
   * @param {Peal.ConnectAdAccountRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ConnectAdAccountResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.ads.connectAccount({
   *         input: {
   *             adAccountId: "adAccountId",
   *             defaultAttributionWindow: "1d_view_7d_click",
   *             displayName: "displayName",
   *             externalAccountId: "externalAccountId",
   *             network: "meta",
   *             vaultRef: "vaultRef",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  connectAccount(
    request: Peal.ConnectAdAccountRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.ConnectAdAccountResponse> {
    return HttpResponsePromise.fromPromise(this.__connectAccount(request, requestOptions));
  }
  private async __connectAccount(
    request: Peal.ConnectAdAccountRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ConnectAdAccountResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.connectAccountConfig, requestOptions);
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
      .setPath('/v1/ConnectAdAccount')
      .setRequestSchema(connectAdAccountRequestRequest)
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
        schema: connectAdAccountResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ConnectAdAccountResponse>(_request);
  }

  /**
   * Disconnects an ad account and deletes its stored access.
   * @param {Peal.DisconnectAdAccountRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.ads.disconnectAccount({
   *         input: {
   *             adAccountId: "adAccountId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  disconnectAccount(
    request: Peal.DisconnectAdAccountRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__disconnectAccount(request, requestOptions));
  }
  private async __disconnectAccount(
    request: Peal.DisconnectAdAccountRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.disconnectAccountConfig, requestOptions);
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
      .setPath('/v1/DisconnectAdAccount')
      .setRequestSchema(disconnectAdAccountRequestRequest)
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
   * Creates a Change Sheet that waits for an owner's approval. Nothing changes on the ad network until then.
   * @param {Peal.ProposeAdChangeRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ProposeAdChangeResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.ads.proposeChange({
   *         input: {
   *             adAccountId: "adAccountId",
   *             campaignId: "campaignId",
   *             currentValue: "currentValue",
   *             estimatedDailySpendDeltaCents: 1,
   *             field: "field",
   *             kind: "pauseCampaign",
   *             linkedPostId: "linkedPostId",
   *             network: "meta",
   *             proposalId: "proposalId",
   *             proposedDailyBudgetCents: 1,
   *             proposedValue: "proposedValue",
   *             rationale: "rationale",
   *             targetRef: "targetRef",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  proposeChange(
    request: Peal.ProposeAdChangeRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.ProposeAdChangeResponse> {
    return HttpResponsePromise.fromPromise(this.__proposeChange(request, requestOptions));
  }
  private async __proposeChange(
    request: Peal.ProposeAdChangeRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ProposeAdChangeResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.proposeChangeConfig, requestOptions);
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
      .setPath('/v1/ProposeAdChange')
      .setRequestSchema(proposeAdChangeRequestRequest)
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
        schema: proposeAdChangeResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([401, 403, 422])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ProposeAdChangeResponse>(_request);
  }

  /**
   * Rejects a proposed ad change, with a reason.
   * @param {Peal.RejectAdChangeRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.ads.rejectChange({
   *         input: {
   *             proposalId: "proposalId",
   *             reason: "reason",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  rejectChange(
    request: Peal.RejectAdChangeRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__rejectChange(request, requestOptions));
  }
  private async __rejectChange(
    request: Peal.RejectAdChangeRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.rejectChangeConfig, requestOptions);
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
      .setPath('/v1/RejectAdChange')
      .setRequestSchema(rejectAdChangeRequestRequest)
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
   * Restores the value from before a verified change.
   * @param {Peal.RollbackAdChangeRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.ads.rollbackChange({
   *         input: {
   *             proposalId: "proposalId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  rollbackChange(
    request: Peal.RollbackAdChangeRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__rollbackChange(request, requestOptions));
  }
  private async __rollbackChange(
    request: Peal.RollbackAdChangeRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.rollbackChangeConfig, requestOptions);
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
      .setPath('/v1/RollbackAdChange')
      .setRequestSchema(rollbackAdChangeRequestRequest)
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
   * Returns connected ad accounts, campaigns, and proposed changes.
   * @param {Peal.GetAdsRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetAdsResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.ads.get({
   *         key: "key"
   *     })
   */
  get(
    request: Peal.GetAdsRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetAdsResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: Peal.GetAdsRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetAdsResponse>> {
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
      .setPath('/v1/WorkspaceAds/{key}')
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
        schema: getAdsResponseResponse,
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
    return this.client.callWithRawResponse<Peal.GetAdsResponse>(_request);
  }

  /**
   * Sends the current ad accounts and proposed changes, then again whenever something changes.
   * @param {WatchAdsRequest} request
   * @param {AdsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<WatchAdsResponse>>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.ads.watch({
   *         key: "key"
   *     })
   */
  public watch(
    request: WatchAdsRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): HttpResponsePromise<Stream<WatchAdsResponse>> {
    return HttpResponsePromise.fromPromise(this.__watch(request, requestOptions));
  }
  private async __watch(
    request: WatchAdsRequest,
    requestOptions?: AdsClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<WatchAdsResponse>>> {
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
      .setPath('/v1/WorkspaceAds/{key}/watch')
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
        schema: watchAdsResponseResponse,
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
    return this.client.openStream<WatchAdsResponse>(_request);
  }
}

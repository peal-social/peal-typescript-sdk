import * as core from '../../core';
import type * as Peal from '..';
import { BaseService } from '../../services/base-service';
import { BaseClientOptions, BaseRequestOptions, ContentType, HttpResponse } from '../../http/types';
import { RequestBuilder } from '../../http/transport/request-builder';
import { SerializationStyle } from '../../http/serialization/base-serializer';
import { PealError } from '../../http/errors/throwable-error';
import { requireCredential, resolveAuthHeaders } from '../../http/auth';
import { SseStream as Stream } from '../../http/utils/sse-stream';
import { HttpResponsePromise, WithRawResponse } from '../../http/response-promise';
import { Supplier, resolveHeaders } from '../../http/utils/supplier';
import { PealEnvironment } from '../../http/environment';
import {
  AcceptInvitationRequest,
  acceptInvitationRequestRequest,
} from '../types/AcceptInvitationRequest';
import { CommandReceipt, commandReceiptResponse } from '../types/CommandReceipt';
import { NotSignedInEncoded } from '../types/NotSignedInEncoded';
import { AcceptInvitationForbiddenResponse } from '../types/AcceptInvitationForbiddenResponse';
import { AcceptInvitationUnprocessableEntityResponse } from '../types/AcceptInvitationUnprocessableEntityResponse';
import {
  ApproveAdChangeRequest,
  approveAdChangeRequestRequest,
} from '../types/ApproveAdChangeRequest';
import { ApproveChangeForbiddenResponse } from '../types/ApproveChangeForbiddenResponse';
import { ApproveChangeUnprocessableEntityResponse } from '../types/ApproveChangeUnprocessableEntityResponse';
import { CancelPostRequest, cancelPostRequestRequest } from '../types/CancelPostRequest';
import { ForbiddenEncoded } from '../types/ForbiddenEncoded';
import { CancelUnprocessableEntityResponse } from '../types/CancelUnprocessableEntityResponse';
import {
  CancelSubscriptionRequest,
  cancelSubscriptionRequestRequest,
} from '../types/CancelSubscriptionRequest';
import { CancelSubscriptionForbiddenResponse } from '../types/CancelSubscriptionForbiddenResponse';
import { CancelSubscriptionUnprocessableEntityResponse } from '../types/CancelSubscriptionUnprocessableEntityResponse';
import {
  ChangeMemberRoleRequest,
  changeMemberRoleRequestRequest,
} from '../types/ChangeMemberRoleRequest';
import { ChangeMemberRoleForbiddenResponse } from '../types/ChangeMemberRoleForbiddenResponse';
import { ChangeMemberRoleUnprocessableEntityResponse } from '../types/ChangeMemberRoleUnprocessableEntityResponse';
import {
  ConfigureAdAccountWritesRequest,
  configureAdAccountWritesRequestRequest,
} from '../types/ConfigureAdAccountWritesRequest';
import { ConfigureWritesForbiddenResponse } from '../types/ConfigureWritesForbiddenResponse';
import { ConfigureWritesUnprocessableEntityResponse } from '../types/ConfigureWritesUnprocessableEntityResponse';
import {
  ConfigureQueueSlotsRequest,
  configureQueueSlotsRequestRequest,
} from '../types/ConfigureQueueSlotsRequest';
import { ConfigureSlotsUnprocessableEntityResponse } from '../types/ConfigureSlotsUnprocessableEntityResponse';
import {
  ConfigureXGuardrailRequest,
  configureXGuardrailRequestRequest,
} from '../types/ConfigureXGuardrailRequest';
import { ConfigureXGuardrailForbiddenResponse } from '../types/ConfigureXGuardrailForbiddenResponse';
import { ConfigureXGuardrailUnprocessableEntityResponse } from '../types/ConfigureXGuardrailUnprocessableEntityResponse';
import {
  ConnectAdAccountRequest,
  connectAdAccountRequestRequest,
} from '../types/ConnectAdAccountRequest';
import {
  ConnectAdAccountResponse,
  connectAdAccountResponseResponse,
} from '../types/ConnectAdAccountResponse';
import { ConnectAccountUnprocessableEntityResponse } from '../types/ConnectAccountUnprocessableEntityResponse';
import {
  ConnectSocialAccountRequest,
  connectSocialAccountRequestRequest,
} from '../types/ConnectSocialAccountRequest';
import {
  ConnectSocialAccountResponse,
  connectSocialAccountResponseResponse,
} from '../types/ConnectSocialAccountResponse';
import { ConnectForbiddenResponse } from '../types/ConnectForbiddenResponse';
import { ConnectUnprocessableEntityResponse } from '../types/ConnectUnprocessableEntityResponse';
import {
  CreateConnectLinkRequest,
  createConnectLinkRequestRequest,
} from '../types/CreateConnectLinkRequest';
import {
  CreateConnectLinkResponse,
  createConnectLinkResponseResponse,
} from '../types/CreateConnectLinkResponse';
import { CreateConnectLinkForbiddenResponse } from '../types/CreateConnectLinkForbiddenResponse';
import { CreateConnectLinkUnprocessableEntityResponse } from '../types/CreateConnectLinkUnprocessableEntityResponse';
import { CreatePostRequest, createPostRequestRequest } from '../types/CreatePostRequest';
import { CreatePostResponse, createPostResponseResponse } from '../types/CreatePostResponse';
import { CreateUnprocessableEntityResponse } from '../types/CreateUnprocessableEntityResponse';
import {
  CreateReviewBatchRequest,
  createReviewBatchRequestRequest,
} from '../types/CreateReviewBatchRequest';
import {
  CreateReviewBatchResponse,
  createReviewBatchResponseResponse,
} from '../types/CreateReviewBatchResponse';
import { CreateBatchUnprocessableEntityResponse } from '../types/CreateBatchUnprocessableEntityResponse';
import {
  CreateWorkspaceRequest,
  createWorkspaceRequestRequest,
} from '../types/CreateWorkspaceRequest';
import {
  CreateWorkspaceResponse,
  createWorkspaceResponseResponse,
} from '../types/CreateWorkspaceResponse';
import { CreateForbiddenResponse } from '../types/CreateForbiddenResponse';
import { CreateUnprocessableEntityResponse1 } from '../types/CreateUnprocessableEntityResponse1';
import {
  DeleteMediaAssetRequest,
  deleteMediaAssetRequestRequest,
} from '../types/DeleteMediaAssetRequest';
import { DeleteUnprocessableEntityResponse } from '../types/DeleteUnprocessableEntityResponse';
import {
  DisconnectAdAccountRequest,
  disconnectAdAccountRequestRequest,
} from '../types/DisconnectAdAccountRequest';
import { DisconnectAccountForbiddenResponse } from '../types/DisconnectAccountForbiddenResponse';
import { DisconnectAccountUnprocessableEntityResponse } from '../types/DisconnectAccountUnprocessableEntityResponse';
import {
  DisconnectSocialAccountRequest,
  disconnectSocialAccountRequestRequest,
} from '../types/DisconnectSocialAccountRequest';
import { DisconnectForbiddenResponse } from '../types/DisconnectForbiddenResponse';
import { DisconnectUnprocessableEntityResponse } from '../types/DisconnectUnprocessableEntityResponse';
import {
  EraseWorkspaceRequest,
  eraseWorkspaceRequestRequest,
} from '../types/EraseWorkspaceRequest';
import { EraseForbiddenResponse } from '../types/EraseForbiddenResponse';
import { EraseUnprocessableEntityResponse } from '../types/EraseUnprocessableEntityResponse';
import { InviteMemberRequest, inviteMemberRequestRequest } from '../types/InviteMemberRequest';
import { InviteMemberForbiddenResponse } from '../types/InviteMemberForbiddenResponse';
import { InviteMemberUnprocessableEntityResponse } from '../types/InviteMemberUnprocessableEntityResponse';
import { IssueApiKeyRequest, issueApiKeyRequestRequest } from '../types/IssueApiKeyRequest';
import { IssueApiKeyResponse, issueApiKeyResponseResponse } from '../types/IssueApiKeyResponse';
import { IssueApiKeyForbiddenResponse } from '../types/IssueApiKeyForbiddenResponse';
import { IssueApiKeyUnprocessableEntityResponse } from '../types/IssueApiKeyUnprocessableEntityResponse';
import {
  MarkMediaReadyRequest,
  markMediaReadyRequestRequest,
} from '../types/MarkMediaReadyRequest';
import { MarkReadyUnprocessableEntityResponse } from '../types/MarkReadyUnprocessableEntityResponse';
import {
  ProposeAdChangeRequest,
  proposeAdChangeRequestRequest,
} from '../types/ProposeAdChangeRequest';
import {
  ProposeAdChangeResponse,
  proposeAdChangeResponseResponse,
} from '../types/ProposeAdChangeResponse';
import { ProposeChangeUnprocessableEntityResponse } from '../types/ProposeChangeUnprocessableEntityResponse';
import {
  RecordReviewDecisionRequest,
  recordReviewDecisionRequestRequest,
} from '../types/RecordReviewDecisionRequest';
import { RecordDecisionUnprocessableEntityResponse } from '../types/RecordDecisionUnprocessableEntityResponse';
import {
  RegisterWebhookEndpointRequest,
  registerWebhookEndpointRequestRequest,
} from '../types/RegisterWebhookEndpointRequest';
import {
  RegisterWebhookEndpointResponse,
  registerWebhookEndpointResponseResponse,
} from '../types/RegisterWebhookEndpointResponse';
import { RegisterForbiddenResponse } from '../types/RegisterForbiddenResponse';
import { RegisterUnprocessableEntityResponse } from '../types/RegisterUnprocessableEntityResponse';
import {
  RejectAdChangeRequest,
  rejectAdChangeRequestRequest,
} from '../types/RejectAdChangeRequest';
import { RejectChangeForbiddenResponse } from '../types/RejectChangeForbiddenResponse';
import { RejectChangeUnprocessableEntityResponse } from '../types/RejectChangeUnprocessableEntityResponse';
import { RemoveMemberRequest, removeMemberRequestRequest } from '../types/RemoveMemberRequest';
import { RemoveMemberForbiddenResponse } from '../types/RemoveMemberForbiddenResponse';
import { RemoveMemberUnprocessableEntityResponse } from '../types/RemoveMemberUnprocessableEntityResponse';
import {
  RemovePaymentMethodRequest,
  removePaymentMethodRequestRequest,
} from '../types/RemovePaymentMethodRequest';
import { RemovePaymentMethodForbiddenResponse } from '../types/RemovePaymentMethodForbiddenResponse';
import { RemovePaymentMethodUnprocessableEntityResponse } from '../types/RemovePaymentMethodUnprocessableEntityResponse';
import {
  RenameWorkspaceRequest,
  renameWorkspaceRequestRequest,
} from '../types/RenameWorkspaceRequest';
import { RenameUnprocessableEntityResponse } from '../types/RenameUnprocessableEntityResponse';
import {
  ReserveMediaUploadRequest,
  reserveMediaUploadRequestRequest,
} from '../types/ReserveMediaUploadRequest';
import {
  ReserveMediaUploadResponse,
  reserveMediaUploadResponseResponse,
} from '../types/ReserveMediaUploadResponse';
import { ReserveUploadUnprocessableEntityResponse } from '../types/ReserveUploadUnprocessableEntityResponse';
import { ReviewPostRequest, reviewPostRequestRequest } from '../types/ReviewPostRequest';
import { ReviewForbiddenResponse } from '../types/ReviewForbiddenResponse';
import { ReviewUnprocessableEntityResponse } from '../types/ReviewUnprocessableEntityResponse';
import { RevokeApiKeyRequest, revokeApiKeyRequestRequest } from '../types/RevokeApiKeyRequest';
import { RevokeApiKeyForbiddenResponse } from '../types/RevokeApiKeyForbiddenResponse';
import { RevokeApiKeyUnprocessableEntityResponse } from '../types/RevokeApiKeyUnprocessableEntityResponse';
import {
  RevokeConnectLinkRequest,
  revokeConnectLinkRequestRequest,
} from '../types/RevokeConnectLinkRequest';
import { RevokeConnectLinkForbiddenResponse } from '../types/RevokeConnectLinkForbiddenResponse';
import { RevokeConnectLinkUnprocessableEntityResponse } from '../types/RevokeConnectLinkUnprocessableEntityResponse';
import {
  RevokeInvitationRequest,
  revokeInvitationRequestRequest,
} from '../types/RevokeInvitationRequest';
import { RevokeInvitationForbiddenResponse } from '../types/RevokeInvitationForbiddenResponse';
import { RevokeInvitationUnprocessableEntityResponse } from '../types/RevokeInvitationUnprocessableEntityResponse';
import {
  RevokeReviewBatchRequest,
  revokeReviewBatchRequestRequest,
} from '../types/RevokeReviewBatchRequest';
import { RevokeBatchUnprocessableEntityResponse } from '../types/RevokeBatchUnprocessableEntityResponse';
import {
  RevokeWebhookEndpointRequest,
  revokeWebhookEndpointRequestRequest,
} from '../types/RevokeWebhookEndpointRequest';
import { RevokeForbiddenResponse } from '../types/RevokeForbiddenResponse';
import { RevokeUnprocessableEntityResponse } from '../types/RevokeUnprocessableEntityResponse';
import {
  RollbackAdChangeRequest,
  rollbackAdChangeRequestRequest,
} from '../types/RollbackAdChangeRequest';
import { RollbackChangeForbiddenResponse } from '../types/RollbackChangeForbiddenResponse';
import { RollbackChangeUnprocessableEntityResponse } from '../types/RollbackChangeUnprocessableEntityResponse';
import { SchedulePostRequest, schedulePostRequestRequest } from '../types/SchedulePostRequest';
import { ScheduleForbiddenResponse } from '../types/ScheduleForbiddenResponse';
import { ScheduleUnprocessableEntityResponse } from '../types/ScheduleUnprocessableEntityResponse';
import {
  SetXAnalyticsOptInRequest,
  setXAnalyticsOptInRequestRequest,
} from '../types/SetXAnalyticsOptInRequest';
import { SetXAnalyticsOptInForbiddenResponse } from '../types/SetXAnalyticsOptInForbiddenResponse';
import { SetXAnalyticsOptInUnprocessableEntityResponse } from '../types/SetXAnalyticsOptInUnprocessableEntityResponse';
import {
  SubmitPostForReviewRequest,
  submitPostForReviewRequestRequest,
} from '../types/SubmitPostForReviewRequest';
import { SubmitForReviewUnprocessableEntityResponse } from '../types/SubmitForReviewUnprocessableEntityResponse';
import { UpdatePostRequest, updatePostRequestRequest } from '../types/UpdatePostRequest';
import { UpdateUnprocessableEntityResponse } from '../types/UpdateUnprocessableEntityResponse';
import { GetFernRootResponse, getFernRootResponseResponse } from '../types/GetFernRootResponse';
import { ConsistencyTimeoutEncoded } from '../types/ConsistencyTimeoutEncoded';
import {
  GetAdsRequest,
  GetAnalyticsRequest,
  GetConnectionsRequest,
  GetEntitlementsBillingRequest,
  GetKeysWorkspacesRequest,
  GetMembersWorkspacesRequest,
  GetPostsRequest,
  GetReviewsRequest,
  WatchAdsRequest,
  WatchConnectionsRequest,
  WatchPostsRequest,
} from './requests';
import {
  WatchFernRootResponse,
  watchFernRootResponseResponse,
} from '../types/WatchFernRootResponse';
import { GetFernRootResponse1, getFernRootResponse1Response } from '../types/GetFernRootResponse1';
import { GetFernRootResponse2, getFernRootResponse2Response } from '../types/GetFernRootResponse2';
import {
  WatchFernRootResponse1,
  watchFernRootResponse1Response,
} from '../types/WatchFernRootResponse1';
import {
  GetEntitlementsFernRootResponse,
  getEntitlementsFernRootResponseResponse,
} from '../types/GetEntitlementsFernRootResponse';
import {
  GetKeysFernRootResponse,
  getKeysFernRootResponseResponse,
} from '../types/GetKeysFernRootResponse';
import {
  GetMembersFernRootResponse,
  getMembersFernRootResponseResponse,
} from '../types/GetMembersFernRootResponse';
import { GetFernRootResponse3, getFernRootResponse3Response } from '../types/GetFernRootResponse3';
import {
  WatchFernRootResponse2,
  watchFernRootResponse2Response,
} from '../types/WatchFernRootResponse2';
import { GetFernRootResponse4, getFernRootResponse4Response } from '../types/GetFernRootResponse4';

export declare namespace PealClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for _FernRoot_ operations.
 * Provides methods to interact with _FernRoot_-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class _FernRoot_Client extends BaseService {
  protected acceptInvitationConfig?: Partial<BaseClientOptions>;

  protected approveChangeConfig?: Partial<BaseClientOptions>;

  protected cancelConfig?: Partial<BaseClientOptions>;

  protected cancelSubscriptionConfig?: Partial<BaseClientOptions>;

  protected changeMemberRoleConfig?: Partial<BaseClientOptions>;

  protected configureWritesConfig?: Partial<BaseClientOptions>;

  protected configureSlotsConfig?: Partial<BaseClientOptions>;

  protected configureXGuardrailConfig?: Partial<BaseClientOptions>;

  protected connectAccountConfig?: Partial<BaseClientOptions>;

  protected connectConfig?: Partial<BaseClientOptions>;

  protected createConnectLinkConfig?: Partial<BaseClientOptions>;

  protected createConfig?: Partial<BaseClientOptions>;

  protected createBatchConfig?: Partial<BaseClientOptions>;

  protected createConfig_1?: Partial<BaseClientOptions>;

  protected deleteConfig?: Partial<BaseClientOptions>;

  protected disconnectAccountConfig?: Partial<BaseClientOptions>;

  protected disconnectConfig?: Partial<BaseClientOptions>;

  protected eraseConfig?: Partial<BaseClientOptions>;

  protected inviteMemberConfig?: Partial<BaseClientOptions>;

  protected issueApiKeyConfig?: Partial<BaseClientOptions>;

  protected markReadyConfig?: Partial<BaseClientOptions>;

  protected proposeChangeConfig?: Partial<BaseClientOptions>;

  protected recordDecisionConfig?: Partial<BaseClientOptions>;

  protected registerConfig?: Partial<BaseClientOptions>;

  protected rejectChangeConfig?: Partial<BaseClientOptions>;

  protected removeMemberConfig?: Partial<BaseClientOptions>;

  protected removePaymentMethodConfig?: Partial<BaseClientOptions>;

  protected renameConfig?: Partial<BaseClientOptions>;

  protected reserveUploadConfig?: Partial<BaseClientOptions>;

  protected reviewConfig?: Partial<BaseClientOptions>;

  protected revokeApiKeyConfig?: Partial<BaseClientOptions>;

  protected revokeConnectLinkConfig?: Partial<BaseClientOptions>;

  protected revokeInvitationConfig?: Partial<BaseClientOptions>;

  protected revokeBatchConfig?: Partial<BaseClientOptions>;

  protected revokeConfig?: Partial<BaseClientOptions>;

  protected rollbackChangeConfig?: Partial<BaseClientOptions>;

  protected scheduleConfig?: Partial<BaseClientOptions>;

  protected setXAnalyticsOptInConfig?: Partial<BaseClientOptions>;

  protected submitForReviewConfig?: Partial<BaseClientOptions>;

  protected updateConfig?: Partial<BaseClientOptions>;

  protected getConfig?: Partial<BaseClientOptions>;

  protected watchConfig?: Partial<BaseClientOptions>;

  protected getConfig_1?: Partial<BaseClientOptions>;

  protected getConfig_2?: Partial<BaseClientOptions>;

  protected watchConfig_1?: Partial<BaseClientOptions>;

  protected getEntitlementsConfig?: Partial<BaseClientOptions>;

  protected getKeysConfig?: Partial<BaseClientOptions>;

  protected getMembersConfig?: Partial<BaseClientOptions>;

  protected getConfig_3?: Partial<BaseClientOptions>;

  protected watchConfig_2?: Partial<BaseClientOptions>;

  protected getConfig_4?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for acceptInvitation.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setAcceptInvitationConfig(config: Partial<BaseClientOptions>): this {
    this.acceptInvitationConfig = config;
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
   * Sets method-level configuration for cancel.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCancelConfig(config: Partial<BaseClientOptions>): this {
    this.cancelConfig = config;
    return this;
  }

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
   * Sets method-level configuration for changeMemberRole.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setChangeMemberRoleConfig(config: Partial<BaseClientOptions>): this {
    this.changeMemberRoleConfig = config;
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
   * Sets method-level configuration for configureSlots.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConfigureSlotsConfig(config: Partial<BaseClientOptions>): this {
    this.configureSlotsConfig = config;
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
   * Sets method-level configuration for connectAccount.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConnectAccountConfig(config: Partial<BaseClientOptions>): this {
    this.connectAccountConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for connect.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setConnectConfig(config: Partial<BaseClientOptions>): this {
    this.connectConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createConnectLink.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConnectLinkConfig(config: Partial<BaseClientOptions>): this {
    this.createConnectLinkConfig = config;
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
   * Sets method-level configuration for createBatch.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateBatchConfig(config: Partial<BaseClientOptions>): this {
    this.createBatchConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for create.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreateConfig_1(config: Partial<BaseClientOptions>): this {
    this.createConfig_1 = config;
    return this;
  }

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
   * Sets method-level configuration for disconnectAccount.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDisconnectAccountConfig(config: Partial<BaseClientOptions>): this {
    this.disconnectAccountConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for disconnect.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setDisconnectConfig(config: Partial<BaseClientOptions>): this {
    this.disconnectConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for erase.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setEraseConfig(config: Partial<BaseClientOptions>): this {
    this.eraseConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for inviteMember.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setInviteMemberConfig(config: Partial<BaseClientOptions>): this {
    this.inviteMemberConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for issueApiKey.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setIssueApiKeyConfig(config: Partial<BaseClientOptions>): this {
    this.issueApiKeyConfig = config;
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
   * Sets method-level configuration for proposeChange.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setProposeChangeConfig(config: Partial<BaseClientOptions>): this {
    this.proposeChangeConfig = config;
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
   * Sets method-level configuration for register.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRegisterConfig(config: Partial<BaseClientOptions>): this {
    this.registerConfig = config;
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
   * Sets method-level configuration for removeMember.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRemoveMemberConfig(config: Partial<BaseClientOptions>): this {
    this.removeMemberConfig = config;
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
   * Sets method-level configuration for rename.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRenameConfig(config: Partial<BaseClientOptions>): this {
    this.renameConfig = config;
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
   * Sets method-level configuration for review.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setReviewConfig(config: Partial<BaseClientOptions>): this {
    this.reviewConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revokeApiKey.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeApiKeyConfig(config: Partial<BaseClientOptions>): this {
    this.revokeApiKeyConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revokeConnectLink.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeConnectLinkConfig(config: Partial<BaseClientOptions>): this {
    this.revokeConnectLinkConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for revokeInvitation.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeInvitationConfig(config: Partial<BaseClientOptions>): this {
    this.revokeInvitationConfig = config;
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
   * Sets method-level configuration for revoke.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setRevokeConfig(config: Partial<BaseClientOptions>): this {
    this.revokeConfig = config;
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
   * Sets method-level configuration for schedule.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setScheduleConfig(config: Partial<BaseClientOptions>): this {
    this.scheduleConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for setXAnalyticsOptIn.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setSetXAnalyticsOptInConfig(config: Partial<BaseClientOptions>): this {
    this.setXAnalyticsOptInConfig = config;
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
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig_1(config: Partial<BaseClientOptions>): this {
    this.getConfig_1 = config;
    return this;
  }

  /**
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig_2(config: Partial<BaseClientOptions>): this {
    this.getConfig_2 = config;
    return this;
  }

  /**
   * Sets method-level configuration for watch.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setWatchConfig_1(config: Partial<BaseClientOptions>): this {
    this.watchConfig_1 = config;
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
   * Sets method-level configuration for getKeys.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetKeysConfig(config: Partial<BaseClientOptions>): this {
    this.getKeysConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getMembers.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetMembersConfig(config: Partial<BaseClientOptions>): this {
    this.getMembersConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig_3(config: Partial<BaseClientOptions>): this {
    this.getConfig_3 = config;
    return this;
  }

  /**
   * Sets method-level configuration for watch.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setWatchConfig_2(config: Partial<BaseClientOptions>): this {
    this.watchConfig_2 = config;
    return this;
  }

  /**
   * Sets method-level configuration for get.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetConfig_4(config: Partial<BaseClientOptions>): this {
    this.getConfig_4 = config;
    return this;
  }

  /**
   * Accepts a pending workspace member invitation for the authenticated human user.
   * @param {Peal.AcceptInvitationRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.acceptInvitation({
   *         input: {
   *             email: "email",
   *             invitationId: "invitationId",
   *             userId: "userId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  acceptInvitation(
    request: Peal.AcceptInvitationRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__acceptInvitation(request, requestOptions));
  }
  private async __acceptInvitation(
    request: Peal.AcceptInvitationRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.acceptInvitationConfig, requestOptions);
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
      .setPath('/v1/AcceptInvitation')
      .setRequestSchema(acceptInvitationRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Human-owner-only approval of a pending Meta or Google Ads Change Sheet proposal. Reads authoritative account status and spend ceilings server-side, executes the change live, and verifies post-write state.
   * @param {Peal.ApproveAdChangeRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.approveChange({
   *         input: {
   *             adAccountId: "adAccountId",
   *             proposalId: "proposalId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  approveChange(
    request: Peal.ApproveAdChangeRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__approveChange(request, requestOptions));
  }
  private async __approveChange(
    request: Peal.ApproveAdChangeRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Cancels a draft, in-review, or scheduled post before dispatch without deleting its audit trail.
   * @param {Peal.CancelPostRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.cancel({
   *         input: {
   *             postId: "postId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  cancel(
    request: Peal.CancelPostRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__cancel(request, requestOptions));
  }
  private async __cancel(
    request: Peal.CancelPostRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Human-owner-only 1-click self-serve cancellation at the end of the current billing period.
   * @param {Peal.CancelSubscriptionRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.cancelSubscription({
   *         input: {
   *             cancelImmediately: true,
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  cancelSubscription(
    request: Peal.CancelSubscriptionRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__cancelSubscription(request, requestOptions));
  }
  private async __cancelSubscription(
    request: Peal.CancelSubscriptionRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Updates a workspace member's RBAC role (`owner`, `editor`, or `approver`).
   * @param {Peal.ChangeMemberRoleRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.changeMemberRole({
   *         input: {
   *             role: "owner",
   *             userId: "userId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  changeMemberRole(
    request: Peal.ChangeMemberRoleRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__changeMemberRole(request, requestOptions));
  }
  private async __changeMemberRole(
    request: Peal.ChangeMemberRoleRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.changeMemberRoleConfig, requestOptions);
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
      .setPath('/v1/ChangeMemberRole')
      .setRequestSchema(changeMemberRoleRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Human-owner-only toggle to opt a connected Meta or Google Ad account out of read-only mode and configure its daily budget ceiling.
   * @param {Peal.ConfigureAdAccountWritesRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.configureWrites({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__configureWrites(request, requestOptions));
  }
  private async __configureWrites(
    request: Peal.ConfigureAdAccountWritesRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Configures recurring weekly publishing slots in the workspace timezone for queue-based scheduling.
   * @param {Peal.ConfigureQueueSlotsRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.configureSlots({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__configureSlots(request, requestOptions));
  }
  private async __configureSlots(
    request: Peal.ConfigureQueueSlotsRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Configures the workspace X API billing mode (`includedAllowance`, `atCostCapped`, or `byoApp`) and monthly spend cap.
   * @param {Peal.ConfigureXGuardrailRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.configureXGuardrail({
   *         input: {
   *             mode: "includedAllowance",
   *             monthlyCapCents: 1,
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  configureXGuardrail(
    request: Peal.ConfigureXGuardrailRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__configureXGuardrail(request, requestOptions));
  }
  private async __configureXGuardrail(
    request: Peal.ConfigureXGuardrailRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Connects a Meta Ads or Google Ads account. All ad accounts start in read-only mode by default.
   * @param {Peal.ConnectAdAccountRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ConnectAdAccountResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connectAccount({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.ConnectAdAccountResponse> {
    return HttpResponsePromise.fromPromise(this.__connectAccount(request, requestOptions));
  }
  private async __connectAccount(
    request: Peal.ConnectAdAccountRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ConnectAdAccountResponse>(_request);
  }

  /**
   * Connects one of the 8 supported social networks (LinkedIn, X, Instagram, Facebook, TikTok, YouTube, Threads, Bluesky) via OAuth.
   * @param {Peal.ConnectSocialAccountRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ConnectSocialAccountResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.connect({
   *         input: {
   *             displayName: "displayName",
   *             externalAccountId: "externalAccountId",
   *             handle: "handle",
   *             loginKind: "instagramLogin",
   *             platform: "linkedin",
   *             socialAccountId: "socialAccountId",
   *             tokenExpiresAt: "tokenExpiresAt",
   *             vaultRef: "vaultRef",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  connect(
    request: Peal.ConnectSocialAccountRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.ConnectSocialAccountResponse> {
    return HttpResponsePromise.fromPromise(this.__connect(request, requestOptions));
  }
  private async __connect(
    request: Peal.ConnectSocialAccountRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.ConnectSocialAccountResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.connectConfig, requestOptions);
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
      .setPath('/v1/ConnectSocialAccount')
      .setRequestSchema(connectSocialAccountRequestRequest)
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
        schema: connectSocialAccountResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ConnectSocialAccountResponse>(_request);
  }

  /**
   * Generates a scoped, zero-password `/connect/:token` link so agency clients can authorize social accounts directly via OAuth.
   * @param {Peal.CreateConnectLinkRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CreateConnectLinkResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.createConnectLink({
   *         input: {
   *             allowedAdNetworks: ["meta"],
   *             allowedPlatforms: ["linkedin"],
   *             connectLinkId: "connectLinkId",
   *             expiresAt: "expiresAt",
   *             label: "label",
   *             maxUses: 1,
   *             tokenDigest: "tokenDigest",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  createConnectLink(
    request: Peal.CreateConnectLinkRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CreateConnectLinkResponse> {
    return HttpResponsePromise.fromPromise(this.__createConnectLink(request, requestOptions));
  }
  private async __createConnectLink(
    request: Peal.CreateConnectLinkRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CreateConnectLinkResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConnectLinkConfig, requestOptions);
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
      .setPath('/v1/CreateConnectLink')
      .setRequestSchema(createConnectLinkRequestRequest)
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
        schema: createConnectLinkResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CreateConnectLinkResponse>(_request);
  }

  /**
   * Creates a multi-network social post draft validated against each network's live text, media, and Peal Cloud X link-post blocking rules.
   * @param {Peal.CreatePostRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CreatePostResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.create({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CreatePostResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: Peal.CreatePostRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CreatePostResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig_1, requestOptions);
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CreatePostResponse>(_request);
  }

  /**
   * Creates a zero-login `/review/:token` weekly approval link so clients can approve or request changes from mobile with no Peal account.
   * @param {Peal.CreateReviewBatchRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CreateReviewBatchResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.createBatch({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CreateReviewBatchResponse> {
    return HttpResponsePromise.fromPromise(this.__createBatch(request, requestOptions));
  }
  private async __createBatch(
    request: Peal.CreateReviewBatchRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CreateReviewBatchResponse>(_request);
  }

  /**
   * Creates a new Peal workspace owned by the authenticated user with its canonical IANA timezone.
   * @param {Peal.CreateWorkspaceRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CreateWorkspaceResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.create({
   *         input: {
   *             name: "name",
   *             ownerId: "ownerId",
   *             slug: "slug",
   *             timeZone: "timeZone",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  create(
    request: Peal.CreateWorkspaceRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CreateWorkspaceResponse> {
    return HttpResponsePromise.fromPromise(this.__create(request, requestOptions));
  }
  private async __create(
    request: Peal.CreateWorkspaceRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CreateWorkspaceResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.createConfig_1, requestOptions);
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
      .setPath('/v1/CreateWorkspace')
      .setRequestSchema(createWorkspaceRequestRequest)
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
        schema: createWorkspaceResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CreateWorkspaceResponse>(_request);
  }

  /**
   * Removes a media asset from the workspace library and deletes its stored bytes.
   * @param {Peal.DeleteMediaAssetRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.delete({
   *         input: {
   *             mediaId: "mediaId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  delete(
    request: Peal.DeleteMediaAssetRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__delete(request, requestOptions));
  }
  private async __delete(
    request: Peal.DeleteMediaAssetRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Disconnects a Meta Ads or Google Ads account and revokes its stored vault credentials.
   * @param {Peal.DisconnectAdAccountRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.disconnectAccount({
   *         input: {
   *             adAccountId: "adAccountId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  disconnectAccount(
    request: Peal.DisconnectAdAccountRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__disconnectAccount(request, requestOptions));
  }
  private async __disconnectAccount(
    request: Peal.DisconnectAdAccountRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Disconnects a social connection and erases its encrypted OAuth tokens from the workspace vault.
   * @param {Peal.DisconnectSocialAccountRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.disconnect({
   *         input: {
   *             socialAccountId: "socialAccountId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  disconnect(
    request: Peal.DisconnectSocialAccountRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__disconnect(request, requestOptions));
  }
  private async __disconnect(
    request: Peal.DisconnectSocialAccountRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.disconnectConfig, requestOptions);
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
      .setPath('/v1/DisconnectSocialAccount')
      .setRequestSchema(disconnectSocialAccountRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Human-owner-only GDPR self-serve erasure of the workspace, scheduled posts, OAuth vault tokens, and analytics profiles.
   * @param {Peal.EraseWorkspaceRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.erase({
   *         input: {
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  erase(
    request: Peal.EraseWorkspaceRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__erase(request, requestOptions));
  }
  private async __erase(
    request: Peal.EraseWorkspaceRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.eraseConfig, requestOptions);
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
      .setPath('/v1/EraseWorkspace')
      .setRequestSchema(eraseWorkspaceRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Invites a teammate to the workspace with zero per-seat surcharges (`owner`, `editor`, or `approver`).
   * @param {Peal.InviteMemberRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.inviteMember({
   *         input: {
   *             email: "email",
   *             invitationId: "invitationId",
   *             role: "owner",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  inviteMember(
    request: Peal.InviteMemberRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__inviteMember(request, requestOptions));
  }
  private async __inviteMember(
    request: Peal.InviteMemberRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.inviteMemberConfig, requestOptions);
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
      .setPath('/v1/InviteMember')
      .setRequestSchema(inviteMemberRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Issues a scoped workspace API key (`PEAL_API_KEY`) for SDK, CLI, or MCP automation.
   * @param {Peal.IssueApiKeyRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.IssueApiKeyResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.issueApiKey({
   *         input: {
   *             apiKeyId: "apiKeyId",
   *             digest: "digest",
   *             label: "label",
   *             prefix: "prefix",
   *             scopes: ["workspace:read"],
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  issueApiKey(
    request: Peal.IssueApiKeyRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.IssueApiKeyResponse> {
    return HttpResponsePromise.fromPromise(this.__issueApiKey(request, requestOptions));
  }
  private async __issueApiKey(
    request: Peal.IssueApiKeyRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.IssueApiKeyResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.issueApiKeyConfig, requestOptions);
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
      .setPath('/v1/IssueApiKey')
      .setRequestSchema(issueApiKeyRequestRequest)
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
        schema: issueApiKeyResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.IssueApiKeyResponse>(_request);
  }

  /**
   * Marks a direct-to-S3 presigned upload complete and records its verified dimensions and alt text without cloud re-compression.
   * @param {Peal.MarkMediaReadyRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.markReady({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__markReady(request, requestOptions));
  }
  private async __markReady(
    request: Peal.MarkMediaReadyRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Creates a safety-first Ads Change Sheet proposal (budget, status, schedule, or boost). Safe for AI agents; requires human owner approval before executing.
   * @param {Peal.ProposeAdChangeRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ProposeAdChangeResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.proposeChange({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.ProposeAdChangeResponse> {
    return HttpResponsePromise.fromPromise(this.__proposeChange(request, requestOptions));
  }
  private async __proposeChange(
    request: Peal.ProposeAdChangeRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ProposeAdChangeResponse>(_request);
  }

  /**
   * Records an `approved` or `changesRequested` client decision on a post in a review batch.
   * @param {Peal.RecordReviewDecisionRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.recordDecision({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__recordDecision(request, requestOptions));
  }
  private async __recordDecision(
    request: Peal.RecordReviewDecisionRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Registers an outbound Standard Webhooks endpoint signed with HMAC-SHA256 (`webhook-id`, `webhook-timestamp`, `webhook-signature`).
   * @param {Peal.RegisterWebhookEndpointRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.RegisterWebhookEndpointResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.register({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.RegisterWebhookEndpointResponse> {
    return HttpResponsePromise.fromPromise(this.__register(request, requestOptions));
  }
  private async __register(
    request: Peal.RegisterWebhookEndpointRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.RegisterWebhookEndpointResponse>(_request);
  }

  /**
   * Human-owner-only rejection of a pending Ads Change Sheet proposal with an audit note.
   * @param {Peal.RejectAdChangeRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.rejectChange({
   *         input: {
   *             proposalId: "proposalId",
   *             reason: "reason",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  rejectChange(
    request: Peal.RejectAdChangeRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__rejectChange(request, requestOptions));
  }
  private async __rejectChange(
    request: Peal.RejectAdChangeRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Removes a member from the workspace and revokes access.
   * @param {Peal.RemoveMemberRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.removeMember({
   *         input: {
   *             userId: "userId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  removeMember(
    request: Peal.RemoveMemberRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__removeMember(request, requestOptions));
  }
  private async __removeMember(
    request: Peal.RemoveMemberRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.removeMemberConfig, requestOptions);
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
      .setPath('/v1/RemoveMember')
      .setRequestSchema(removeMemberRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Human-owner-only 1-click removal of the stored payment method on file.
   * @param {Peal.RemovePaymentMethodRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.removePaymentMethod({
   *         input: {
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  removePaymentMethod(
    request: Peal.RemovePaymentMethodRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__removePaymentMethod(request, requestOptions));
  }
  private async __removePaymentMethod(
    request: Peal.RemovePaymentMethodRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Renames the workspace display label.
   * @param {Peal.RenameWorkspaceRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.rename({
   *         input: {
   *             name: "name",
   *             timeZone: "timeZone",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  rename(
    request: Peal.RenameWorkspaceRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__rename(request, requestOptions));
  }
  private async __rename(
    request: Peal.RenameWorkspaceRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.renameConfig, requestOptions);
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
      .setPath('/v1/RenameWorkspace')
      .setRequestSchema(renameWorkspaceRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Reserves a zero-recompression direct S3-compatible media upload and validates MIME type and byte size limits upfront.
   * @param {Peal.ReserveMediaUploadRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.ReserveMediaUploadResponse>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.reserveUpload({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.ReserveMediaUploadResponse> {
    return HttpResponsePromise.fromPromise(this.__reserveUpload(request, requestOptions));
  }
  private async __reserveUpload(
    request: Peal.ReserveMediaUploadRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.ReserveMediaUploadResponse>(_request);
  }

  /**
   * Approves or requests revisions on a post awaiting workspace review.
   * @param {Peal.ReviewPostRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.review({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__review(request, requestOptions));
  }
  private async __review(
    request: Peal.ReviewPostRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Immediately revokes a scoped workspace API key.
   * @param {Peal.RevokeApiKeyRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.revokeApiKey({
   *         input: {
   *             apiKeyId: "apiKeyId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revokeApiKey(
    request: Peal.RevokeApiKeyRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revokeApiKey(request, requestOptions));
  }
  private async __revokeApiKey(
    request: Peal.RevokeApiKeyRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.revokeApiKeyConfig, requestOptions);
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
      .setPath('/v1/RevokeApiKey')
      .setRequestSchema(revokeApiKeyRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Revokes a client `/connect/:token` OAuth link.
   * @param {Peal.RevokeConnectLinkRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.revokeConnectLink({
   *         input: {
   *             connectLinkId: "connectLinkId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revokeConnectLink(
    request: Peal.RevokeConnectLinkRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revokeConnectLink(request, requestOptions));
  }
  private async __revokeConnectLink(
    request: Peal.RevokeConnectLinkRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.revokeConnectLinkConfig, requestOptions);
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
      .setPath('/v1/RevokeConnectLink')
      .setRequestSchema(revokeConnectLinkRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Revokes a pending workspace member invitation.
   * @param {Peal.RevokeInvitationRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.revokeInvitation({
   *         input: {
   *             invitationId: "invitationId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revokeInvitation(
    request: Peal.RevokeInvitationRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revokeInvitation(request, requestOptions));
  }
  private async __revokeInvitation(
    request: Peal.RevokeInvitationRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.revokeInvitationConfig, requestOptions);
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
      .setPath('/v1/RevokeInvitation')
      .setRequestSchema(revokeInvitationRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Revokes a client `/review/:token` weekly approval link.
   * @param {Peal.RevokeReviewBatchRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.revokeBatch({
   *         input: {
   *             reviewBatchId: "reviewBatchId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revokeBatch(
    request: Peal.RevokeReviewBatchRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revokeBatch(request, requestOptions));
  }
  private async __revokeBatch(
    request: Peal.RevokeReviewBatchRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Revokes an outbound webhook endpoint and stops deliveries.
   * @param {Peal.RevokeWebhookEndpointRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.revoke({
   *         input: {
   *             endpointId: "endpointId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  revoke(
    request: Peal.RevokeWebhookEndpointRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__revoke(request, requestOptions));
  }
  private async __revoke(
    request: Peal.RevokeWebhookEndpointRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Human-owner-only 1-click rollback that restores the exact pre-change Meta or Google Ads state captured on the Change Sheet.
   * @param {Peal.RollbackAdChangeRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.rollbackChange({
   *         input: {
   *             proposalId: "proposalId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  rollbackChange(
    request: Peal.RollbackAdChangeRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__rollbackChange(request, requestOptions));
  }
  private async __rollbackChange(
    request: Peal.RollbackAdChangeRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Schedules a validated post for exact-timestamp or queue-slot publishing across all selected networks.
   * @param {Peal.SchedulePostRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.schedule({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__schedule(request, requestOptions));
  }
  private async __schedule(
    request: Peal.SchedulePostRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Opts an X connection in or out of post-level X analytics reads ($0.005/call X API cost; off by default).
   * @param {Peal.SetXAnalyticsOptInRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.setXAnalyticsOptIn({
   *         input: {
   *             enabled: true,
   *             socialAccountId: "socialAccountId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  setXAnalyticsOptIn(
    request: Peal.SetXAnalyticsOptInRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__setXAnalyticsOptIn(request, requestOptions));
  }
  private async __setXAnalyticsOptIn(
    request: Peal.SetXAnalyticsOptInRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.CommandReceipt>> {
    const resolvedConfig = this.getResolvedConfig(this.setXAnalyticsOptInConfig, requestOptions);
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
      .setPath('/v1/SetXAnalyticsOptIn')
      .setRequestSchema(setXAnalyticsOptInRequestRequest)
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Moves a draft post into `inReview` so internal approvers or external clients can sign off before publishing.
   * @param {Peal.SubmitPostForReviewRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.submitForReview({
   *         input: {
   *             postId: "postId",
   *             workspaceId: "workspaceId"
   *         }
   *     })
   */
  submitForReview(
    request: Peal.SubmitPostForReviewRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__submitForReview(request, requestOptions));
  }
  private async __submitForReview(
    request: Peal.SubmitPostForReviewRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Updates copy, media attachments, first comment, thread parts, or targets on an existing post draft.
   * @param {Peal.UpdatePostRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.CommandReceipt>} - Command accepted and committed to the event log.
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.update({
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
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.CommandReceipt> {
    return HttpResponsePromise.fromPromise(this.__update(request, requestOptions));
  }
  private async __update(
    request: Peal.UpdatePostRequest,
    requestOptions?: PealClient.RequestOptions,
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
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<Peal.CommandReceipt>(_request);
  }

  /**
   * Reads the workspace's connected Meta/Google Ads accounts and Change Sheet queue. Pass `stream` and `version` from a command receipt for read-your-writes consistency.
   * @param {Peal.GetAdsRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetFernRootResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.get({
   *         key: "key"
   *     })
   */
  get(
    request: Peal.GetAdsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetFernRootResponse> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: Peal.GetAdsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetFernRootResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig_4, requestOptions);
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
        schema: getFernRootResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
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
    return this.client.callWithRawResponse<Peal.GetFernRootResponse>(_request);
  }

  /**
   * Streams real-time Server-Sent Events (SSE) whenever connected ad accounts or Ads Change Sheets update.
   * @param {WatchAdsRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<WatchFernRootResponse>>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.watch({
   *         key: "key"
   *     })
   */
  public watch(
    request: WatchAdsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Stream<WatchFernRootResponse>> {
    return HttpResponsePromise.fromPromise(this.__watch(request, requestOptions));
  }
  private async __watch(
    request: WatchAdsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<WatchFernRootResponse>>> {
    const resolvedConfig = this.getResolvedConfig(this.watchConfig_2, requestOptions);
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
        schema: watchFernRootResponseResponse,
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
    return this.client.openStream<WatchFernRootResponse>(_request);
  }

  /**
   * Reads strictly separated organic (Peal + Native Day-1) and paid (Meta + Google Ads with explicit attribution windows) analytics for a workspace.
   * @param {Peal.GetAnalyticsRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetFernRootResponse1>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.get({
   *         key: "key"
   *     })
   */
  get(
    request: Peal.GetAnalyticsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetFernRootResponse1> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: Peal.GetAnalyticsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetFernRootResponse1>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig_4, requestOptions);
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
        schema: getFernRootResponse1Response,
        contentType: ContentType.Json,
        status: 200,
      })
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
    return this.client.callWithRawResponse<Peal.GetFernRootResponse1>(_request);
  }

  /**
   * Reads workspace OAuth connections, token expiry health, and active client connect links.
   * @param {Peal.GetConnectionsRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetFernRootResponse2>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.get({
   *         key: "key"
   *     })
   */
  get(
    request: Peal.GetConnectionsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetFernRootResponse2> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: Peal.GetConnectionsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetFernRootResponse2>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig_4, requestOptions);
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
      .setPath('/v1/WorkspaceConnections/{key}')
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
        schema: getFernRootResponse2Response,
        contentType: ContentType.Json,
        status: 200,
      })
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
    return this.client.callWithRawResponse<Peal.GetFernRootResponse2>(_request);
  }

  /**
   * Streams real-time Server-Sent Events (SSE) for social connections, token expiry warnings, and reconnects.
   * @param {WatchConnectionsRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<WatchFernRootResponse1>>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.watch({
   *         key: "key"
   *     })
   */
  public watch(
    request: WatchConnectionsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Stream<WatchFernRootResponse1>> {
    return HttpResponsePromise.fromPromise(this.__watch(request, requestOptions));
  }
  private async __watch(
    request: WatchConnectionsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<WatchFernRootResponse1>>> {
    const resolvedConfig = this.getResolvedConfig(this.watchConfig_2, requestOptions);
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
      .setPath('/v1/WorkspaceConnections/{key}/watch')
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
        schema: watchFernRootResponse1Response,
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
    return this.client.openStream<WatchFernRootResponse1>(_request);
  }

  /**
   * Reads the workspace's active plan tier, flat USD limits, and monthly X API standard/link post usage.
   * @param {Peal.GetEntitlementsBillingRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetEntitlementsFernRootResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.getEntitlements({
   *         key: "key"
   *     })
   */
  getEntitlements(
    request: Peal.GetEntitlementsBillingRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetEntitlementsFernRootResponse> {
    return HttpResponsePromise.fromPromise(this.__getEntitlements(request, requestOptions));
  }
  private async __getEntitlements(
    request: Peal.GetEntitlementsBillingRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetEntitlementsFernRootResponse>> {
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
        schema: getEntitlementsFernRootResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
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
    return this.client.callWithRawResponse<Peal.GetEntitlementsFernRootResponse>(_request);
  }

  /**
   * Lists active and revoked API keys issued for the workspace (secrets are never returned after creation).
   * @param {Peal.GetKeysWorkspacesRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetKeysFernRootResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.getKeys({
   *         key: "key"
   *     })
   */
  getKeys(
    request: Peal.GetKeysWorkspacesRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetKeysFernRootResponse> {
    return HttpResponsePromise.fromPromise(this.__getKeys(request, requestOptions));
  }
  private async __getKeys(
    request: Peal.GetKeysWorkspacesRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetKeysFernRootResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getKeysConfig, requestOptions);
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
      .setPath('/v1/WorkspaceKeys/{key}')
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
        schema: getKeysFernRootResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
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
    return this.client.callWithRawResponse<Peal.GetKeysFernRootResponse>(_request);
  }

  /**
   * Lists workspace members, roles (`owner`, `editor`, `approver`), and pending invitations.
   * @param {Peal.GetMembersWorkspacesRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetMembersFernRootResponse>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.getMembers({
   *         key: "key"
   *     })
   */
  getMembers(
    request: Peal.GetMembersWorkspacesRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetMembersFernRootResponse> {
    return HttpResponsePromise.fromPromise(this.__getMembers(request, requestOptions));
  }
  private async __getMembers(
    request: Peal.GetMembersWorkspacesRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetMembersFernRootResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getMembersConfig, requestOptions);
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
      .setPath('/v1/WorkspaceMembers/{key}')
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
        schema: getMembersFernRootResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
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
    return this.client.callWithRawResponse<Peal.GetMembersFernRootResponse>(_request);
  }

  /**
   * Reads all drafts, in-review, scheduled, published, and preserved-draft failed posts for a workspace. Supports `stream` + `version` read-your-writes cursors.
   * @param {Peal.GetPostsRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetFernRootResponse3>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.get({
   *         key: "key"
   *     })
   */
  get(
    request: Peal.GetPostsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetFernRootResponse3> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: Peal.GetPostsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetFernRootResponse3>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig_4, requestOptions);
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
        schema: getFernRootResponse3Response,
        contentType: ContentType.Json,
        status: 200,
      })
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
    return this.client.callWithRawResponse<Peal.GetFernRootResponse3>(_request);
  }

  /**
   * Streams real-time Server-Sent Events (SSE) as posts transition through review, scheduling, live verification, or failure recovery.
   * @param {WatchPostsRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Stream<WatchFernRootResponse2>>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.watch({
   *         key: "key"
   *     })
   */
  public watch(
    request: WatchPostsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Stream<WatchFernRootResponse2>> {
    return HttpResponsePromise.fromPromise(this.__watch(request, requestOptions));
  }
  private async __watch(
    request: WatchPostsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Stream<WatchFernRootResponse2>>> {
    const resolvedConfig = this.getResolvedConfig(this.watchConfig_2, requestOptions);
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
        schema: watchFernRootResponse2Response,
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
    return this.client.openStream<WatchFernRootResponse2>(_request);
  }

  /**
   * Reads active weekly client `/review/:token` batches and recorded approval/revision decisions.
   * @param {Peal.GetReviewsRequest} request
   * @param {PealClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<Peal.GetFernRootResponse4>} - Success
   *
   * @throws {@link Peal.UnauthorizedError}
   * @throws {@link Peal.ForbiddenError}
   * @throws {@link Peal.UnprocessableEntityError}
   * @throws {@link errors.PealError}
   * @throws {@link errors.PealTimeoutError}
   *
   * @example
   *     await client.get({
   *         key: "key"
   *     })
   */
  get(
    request: Peal.GetReviewsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): HttpResponsePromise<Peal.GetFernRootResponse4> {
    return HttpResponsePromise.fromPromise(this.__get(request, requestOptions));
  }
  private async __get(
    request: Peal.GetReviewsRequest,
    requestOptions?: PealClient.RequestOptions,
  ): Promise<WithRawResponse<Peal.GetFernRootResponse4>> {
    const resolvedConfig = this.getResolvedConfig(this.getConfig_4, requestOptions);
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
        schema: getFernRootResponse4Response,
        contentType: ContentType.Json,
        status: 200,
      })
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
    return this.client.callWithRawResponse<Peal.GetFernRootResponse4>(_request);
  }
}

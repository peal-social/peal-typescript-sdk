import { PealEnvironment } from './http/environment';
import {
  BaseClientOptions,
  BaseRequestOptions,
  NormalizedClientOptions,
  core,
  normalizeClientOptions,
} from './http/types';
import { Supplier } from './http/utils/supplier';
import { makePassthroughRequest } from './http/utils/passthrough-request';
import { resolveAuthHeaders } from './http/auth';
import { RUNTIME } from './http/utils/runtime';
import { _FernRoot_Client } from './api/client/Client';

export default class PealClient {
  protected readonly _options: NormalizedClientOptions<BaseClientOptions>;

  private readonly _fernRoot_: _FernRoot_Client;

  public readonly acceptInvitation: _FernRoot_Client['acceptInvitation'];

  public readonly approveChange: _FernRoot_Client['approveChange'];

  public readonly cancel: _FernRoot_Client['cancel'];

  public readonly cancelSubscription: _FernRoot_Client['cancelSubscription'];

  public readonly changeMemberRole: _FernRoot_Client['changeMemberRole'];

  public readonly configureWrites: _FernRoot_Client['configureWrites'];

  public readonly configureSlots: _FernRoot_Client['configureSlots'];

  public readonly configureXGuardrail: _FernRoot_Client['configureXGuardrail'];

  public readonly connectAccount: _FernRoot_Client['connectAccount'];

  public readonly connect: _FernRoot_Client['connect'];

  public readonly createConnectLink: _FernRoot_Client['createConnectLink'];

  public readonly create: _FernRoot_Client['create'];

  public readonly createBatch: _FernRoot_Client['createBatch'];

  public readonly create: _FernRoot_Client['create'];

  public readonly delete: _FernRoot_Client['delete'];

  public readonly disconnectAccount: _FernRoot_Client['disconnectAccount'];

  public readonly disconnect: _FernRoot_Client['disconnect'];

  public readonly erase: _FernRoot_Client['erase'];

  public readonly inviteMember: _FernRoot_Client['inviteMember'];

  public readonly issueApiKey: _FernRoot_Client['issueApiKey'];

  public readonly markReady: _FernRoot_Client['markReady'];

  public readonly proposeChange: _FernRoot_Client['proposeChange'];

  public readonly recordDecision: _FernRoot_Client['recordDecision'];

  public readonly register: _FernRoot_Client['register'];

  public readonly rejectChange: _FernRoot_Client['rejectChange'];

  public readonly removeMember: _FernRoot_Client['removeMember'];

  public readonly removePaymentMethod: _FernRoot_Client['removePaymentMethod'];

  public readonly rename: _FernRoot_Client['rename'];

  public readonly reserveUpload: _FernRoot_Client['reserveUpload'];

  public readonly review: _FernRoot_Client['review'];

  public readonly revokeApiKey: _FernRoot_Client['revokeApiKey'];

  public readonly revokeConnectLink: _FernRoot_Client['revokeConnectLink'];

  public readonly revokeInvitation: _FernRoot_Client['revokeInvitation'];

  public readonly revokeBatch: _FernRoot_Client['revokeBatch'];

  public readonly revoke: _FernRoot_Client['revoke'];

  public readonly rollbackChange: _FernRoot_Client['rollbackChange'];

  public readonly schedule: _FernRoot_Client['schedule'];

  public readonly setXAnalyticsOptIn: _FernRoot_Client['setXAnalyticsOptIn'];

  public readonly submitForReview: _FernRoot_Client['submitForReview'];

  public readonly update: _FernRoot_Client['update'];

  public readonly get: _FernRoot_Client['get'];

  public readonly watch: _FernRoot_Client['watch'];

  public readonly get: _FernRoot_Client['get'];

  public readonly get: _FernRoot_Client['get'];

  public readonly watch: _FernRoot_Client['watch'];

  public readonly getEntitlements: _FernRoot_Client['getEntitlements'];

  public readonly getKeys: _FernRoot_Client['getKeys'];

  public readonly getMembers: _FernRoot_Client['getMembers'];

  public readonly get: _FernRoot_Client['get'];

  public readonly watch: _FernRoot_Client['watch'];

  public readonly get: _FernRoot_Client['get'];

  constructor(options: BaseClientOptions) {
    this._options = normalizeClientOptions(options);

    this._fernRoot_ = new _FernRoot_Client(this._options);

    this.acceptInvitation = this._fernRoot_.acceptInvitation.bind(this._fernRoot_);

    this.approveChange = this._fernRoot_.approveChange.bind(this._fernRoot_);

    this.cancel = this._fernRoot_.cancel.bind(this._fernRoot_);

    this.cancelSubscription = this._fernRoot_.cancelSubscription.bind(this._fernRoot_);

    this.changeMemberRole = this._fernRoot_.changeMemberRole.bind(this._fernRoot_);

    this.configureWrites = this._fernRoot_.configureWrites.bind(this._fernRoot_);

    this.configureSlots = this._fernRoot_.configureSlots.bind(this._fernRoot_);

    this.configureXGuardrail = this._fernRoot_.configureXGuardrail.bind(this._fernRoot_);

    this.connectAccount = this._fernRoot_.connectAccount.bind(this._fernRoot_);

    this.connect = this._fernRoot_.connect.bind(this._fernRoot_);

    this.createConnectLink = this._fernRoot_.createConnectLink.bind(this._fernRoot_);

    this.create = this._fernRoot_.create.bind(this._fernRoot_);

    this.createBatch = this._fernRoot_.createBatch.bind(this._fernRoot_);

    this.create = this._fernRoot_.create.bind(this._fernRoot_);

    this.delete = this._fernRoot_.delete.bind(this._fernRoot_);

    this.disconnectAccount = this._fernRoot_.disconnectAccount.bind(this._fernRoot_);

    this.disconnect = this._fernRoot_.disconnect.bind(this._fernRoot_);

    this.erase = this._fernRoot_.erase.bind(this._fernRoot_);

    this.inviteMember = this._fernRoot_.inviteMember.bind(this._fernRoot_);

    this.issueApiKey = this._fernRoot_.issueApiKey.bind(this._fernRoot_);

    this.markReady = this._fernRoot_.markReady.bind(this._fernRoot_);

    this.proposeChange = this._fernRoot_.proposeChange.bind(this._fernRoot_);

    this.recordDecision = this._fernRoot_.recordDecision.bind(this._fernRoot_);

    this.register = this._fernRoot_.register.bind(this._fernRoot_);

    this.rejectChange = this._fernRoot_.rejectChange.bind(this._fernRoot_);

    this.removeMember = this._fernRoot_.removeMember.bind(this._fernRoot_);

    this.removePaymentMethod = this._fernRoot_.removePaymentMethod.bind(this._fernRoot_);

    this.rename = this._fernRoot_.rename.bind(this._fernRoot_);

    this.reserveUpload = this._fernRoot_.reserveUpload.bind(this._fernRoot_);

    this.review = this._fernRoot_.review.bind(this._fernRoot_);

    this.revokeApiKey = this._fernRoot_.revokeApiKey.bind(this._fernRoot_);

    this.revokeConnectLink = this._fernRoot_.revokeConnectLink.bind(this._fernRoot_);

    this.revokeInvitation = this._fernRoot_.revokeInvitation.bind(this._fernRoot_);

    this.revokeBatch = this._fernRoot_.revokeBatch.bind(this._fernRoot_);

    this.revoke = this._fernRoot_.revoke.bind(this._fernRoot_);

    this.rollbackChange = this._fernRoot_.rollbackChange.bind(this._fernRoot_);

    this.schedule = this._fernRoot_.schedule.bind(this._fernRoot_);

    this.setXAnalyticsOptIn = this._fernRoot_.setXAnalyticsOptIn.bind(this._fernRoot_);

    this.submitForReview = this._fernRoot_.submitForReview.bind(this._fernRoot_);

    this.update = this._fernRoot_.update.bind(this._fernRoot_);

    this.get = this._fernRoot_.get.bind(this._fernRoot_);

    this.watch = this._fernRoot_.watch.bind(this._fernRoot_);

    this.get = this._fernRoot_.get.bind(this._fernRoot_);

    this.get = this._fernRoot_.get.bind(this._fernRoot_);

    this.watch = this._fernRoot_.watch.bind(this._fernRoot_);

    this.getEntitlements = this._fernRoot_.getEntitlements.bind(this._fernRoot_);

    this.getKeys = this._fernRoot_.getKeys.bind(this._fernRoot_);

    this.getMembers = this._fernRoot_.getMembers.bind(this._fernRoot_);

    this.get = this._fernRoot_.get.bind(this._fernRoot_);

    this.watch = this._fernRoot_.watch.bind(this._fernRoot_);

    this.get = this._fernRoot_.get.bind(this._fernRoot_);
  }

  /**
   * Escape hatch for calling an endpoint this SDK doesn't wrap: resolves `input` against the
   * configured baseUrl/environment, applies the SDK's default headers, auth, timeout, and retry
   * policy, and returns the raw `Response` — no request/response schema validation.
   */
  public async fetch(
    input: Request | string | URL,
    init?: RequestInit,
    requestOptions?: core.PassthroughRequest.RequestOptions,
  ): Promise<Response> {
    const resolvedAuthHeaders = await resolveAuthHeaders(
      this._options,
      async () => (await Supplier.get(this._options.token)) ?? process.env?.['PEAL_API_KEY'],
      'Bearer',
    );
    const identityHeaders = {
      'X-Fern-Language': 'JavaScript',
      'X-Fern-SDK-Name': '@peal-social/sdk',
      'X-Fern-SDK-Version': '2.0.0-alpha.0',
      'User-Agent': '@peal-social/sdk/2.0.0-alpha.0',
      'X-Fern-Runtime': RUNTIME.type,
      ...(RUNTIME.version !== undefined ? { 'X-Fern-Runtime-Version': RUNTIME.version } : {}),
    };
    return makePassthroughRequest(
      input,
      init,
      {
        baseUrl: this._options.baseUrl ?? this._options.environment,
        headers: {
          ...identityHeaders,
          'X-PostHog-Session-Id': this._options.postHogSessionId,
          ...this._options.headers,
        },
        authHeaders: {
          ...resolvedAuthHeaders,
        },
        timeoutInSeconds: this._options.timeoutInSeconds,
        maxRetries: this._options.maxRetries,
        fetch: this._options.fetch,
        logging: this._options.logging,
      },
      requestOptions,
    );
  }
}

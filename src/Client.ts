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
import { WorkspacesClient } from './api/resources/workspaces';
import { AdsClient } from './api/resources/ads';
import { AnalyticsClient } from './api/resources/analytics';
import { PostsClient } from './api/resources/posts';
import { BillingClient } from './api/resources/billing';
import { CapabilitiesClient } from './api/resources/capabilities';
import { QueuesClient } from './api/resources/queues';
import { ConnectSessionsClient } from './api/resources/connectSessions';
import { ConnectionsClient } from './api/resources/connections';
import { ReviewsClient } from './api/resources/reviews';
import { MediaClient } from './api/resources/media';
import { ProfilesClient } from './api/resources/profiles';
import { WebhooksClient } from './api/resources/webhooks';

export declare namespace PealClient {
  export type Options = BaseClientOptions;
  export interface RequestOptions extends BaseRequestOptions {}
}

export class PealClient {
  protected readonly _options: NormalizedClientOptions<BaseClientOptions>;

  protected _workspaces: WorkspacesClient | undefined;

  protected _ads: AdsClient | undefined;

  protected _analytics: AnalyticsClient | undefined;

  protected _posts: PostsClient | undefined;

  protected _billing: BillingClient | undefined;

  protected _capabilities: CapabilitiesClient | undefined;

  protected _queues: QueuesClient | undefined;

  protected _connectSessions: ConnectSessionsClient | undefined;

  protected _connections: ConnectionsClient | undefined;

  protected _reviews: ReviewsClient | undefined;

  protected _media: MediaClient | undefined;

  protected _profiles: ProfilesClient | undefined;

  protected _webhooks: WebhooksClient | undefined;

  constructor(options: BaseClientOptions) {
    this._options = normalizeClientOptions(options);
  }

  public get workspaces(): WorkspacesClient {
    return (this._workspaces ??= new WorkspacesClient(this._options));
  }

  public get ads(): AdsClient {
    return (this._ads ??= new AdsClient(this._options));
  }

  public get analytics(): AnalyticsClient {
    return (this._analytics ??= new AnalyticsClient(this._options));
  }

  public get posts(): PostsClient {
    return (this._posts ??= new PostsClient(this._options));
  }

  public get billing(): BillingClient {
    return (this._billing ??= new BillingClient(this._options));
  }

  public get capabilities(): CapabilitiesClient {
    return (this._capabilities ??= new CapabilitiesClient(this._options));
  }

  public get queues(): QueuesClient {
    return (this._queues ??= new QueuesClient(this._options));
  }

  public get connectSessions(): ConnectSessionsClient {
    return (this._connectSessions ??= new ConnectSessionsClient(this._options));
  }

  public get connections(): ConnectionsClient {
    return (this._connections ??= new ConnectionsClient(this._options));
  }

  public get reviews(): ReviewsClient {
    return (this._reviews ??= new ReviewsClient(this._options));
  }

  public get media(): MediaClient {
    return (this._media ??= new MediaClient(this._options));
  }

  public get profiles(): ProfilesClient {
    return (this._profiles ??= new ProfilesClient(this._options));
  }

  public get webhooks(): WebhooksClient {
    return (this._webhooks ??= new WebhooksClient(this._options));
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

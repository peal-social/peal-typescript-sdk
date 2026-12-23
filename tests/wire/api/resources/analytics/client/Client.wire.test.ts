import { describe, it, expect, vi, afterEach } from 'vitest';
import { AnalyticsClient } from '../../../../../../src/api/resources/analytics/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { BadRequestError } from '../../../../../../src/api/errors/BadRequestError';
import { UnauthorizedError } from '../../../../../../src/api/errors/UnauthorizedError';

const baseUrl = 'https://wire-test.example.com';

describe('AnalyticsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('listAccountMetrics sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: [
              {
                connectionId: 'test-value',
                deltaSeq: 0,
                followersCount: 0,
                followersDelta: -9007199254740991,
                impressions: 0,
                isFinalized: true,
                organizationId: 'test-value',
                platform: 'linkedin',
                profileId: 'test-value',
                profileViews: 0,
                reach: 0,
                scope: 'organic',
                snapshotDate: 'test-value',
                syncedAt: 'test-value',
                views: 0,
                websiteClicks: 0,
              },
            ],
            pagination: { hasMore: true, nextCursor: 'test-value' },
            strictSeparationInvariant: 'organic_and_paid_never_blended',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.listAccountMetrics({
      connectionId: 'test-value',
      cursor: 'test-value',
      limit: 'test-value',
      platform: 'test-value',
      profileId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('connectionId')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('limit')).toBe('test-value');
    expect(parsedUrl.searchParams.get('platform')).toBe('test-value');
    expect(parsedUrl.searchParams.get('profileId')).toBe('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: [
        {
          connectionId: 'test-value',
          deltaSeq: 0,
          followersCount: 0,
          followersDelta: -9007199254740991,
          impressions: 0,
          isFinalized: true,
          organizationId: 'test-value',
          platform: 'linkedin',
          profileId: 'test-value',
          profileViews: 0,
          reach: 0,
          scope: 'organic',
          snapshotDate: 'test-value',
          syncedAt: 'test-value',
          views: 0,
          websiteClicks: 0,
        },
      ],
      pagination: { hasMore: true, nextCursor: 'test-value' },
      strictSeparationInvariant: 'organic_and_paid_never_blended',
    });
  });

  it('listAccountMetrics decodes a 400 response as BadRequestError', async () => {
    const errorWireBody = {
      _tag: 'ApiBadRequestError',
      error: {
        code: 'INVALID_REQUEST',
        hint: 'test-value',
        message: 'test-value',
        retryable: true,
      },
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.listAccountMetrics({
        connectionId: 'test-value',
        cursor: 'test-value',
        limit: 'test-value',
        platform: 'test-value',
        profileId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.listAccountMetrics({
        connectionId: 'test-value',
        cursor: 'test-value',
        limit: 'test-value',
        platform: 'test-value',
        profileId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: {
        _tag: 'ApiBadRequestError',
        error: {
          code: 'INVALID_REQUEST',
          hint: 'test-value',
          message: 'test-value',
          retryable: true,
        },
      },
    });
  });

  it('listPaidAdMetrics sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: [
              {
                adAccountId: 'test-value',
                adId: 'test-value',
                adSetId: 'test-value',
                attributionWindow: '1d_view_7d_click',
                campaignId: 'test-value',
                clicks: 0,
                conversionAction: 'test-value',
                conversionValueMinorUnits: 0,
                conversions: 0,
                cpcMinorUnits: 0,
                cpmMinorUnits: 0,
                ctr: 0,
                currency: 'test-value',
                day: 'test-value',
                deltaSeq: 0,
                impressions: 0,
                isFinalized: true,
                linkedPostId: 'test-value',
                nativeBoostPostRef: 'test-value',
                network: 'meta',
                organizationId: 'test-value',
                profileId: 'test-value',
                reach: 0,
                roas: 0,
                scope: 'paid',
                spendMinorUnits: 0,
                syncedAt: 'test-value',
              },
            ],
            pagination: { hasMore: true, nextCursor: 'test-value' },
            strictSeparationInvariant: 'organic_and_paid_never_blended',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.listPaidAdMetrics({
      adAccountId: 'test-value',
      cursor: 'test-value',
      limit: 'test-value',
      network: 'test-value',
      profileId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('adAccountId')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('limit')).toBe('test-value');
    expect(parsedUrl.searchParams.get('network')).toBe('test-value');
    expect(parsedUrl.searchParams.get('profileId')).toBe('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: [
        {
          adAccountId: 'test-value',
          adId: 'test-value',
          adSetId: 'test-value',
          attributionWindow: '1d_view_7d_click',
          campaignId: 'test-value',
          clicks: 0,
          conversionAction: 'test-value',
          conversionValueMinorUnits: 0,
          conversions: 0,
          cpcMinorUnits: 0,
          cpmMinorUnits: 0,
          ctr: 0,
          currency: 'test-value',
          day: 'test-value',
          deltaSeq: 0,
          impressions: 0,
          isFinalized: true,
          linkedPostId: 'test-value',
          nativeBoostPostRef: 'test-value',
          network: 'meta',
          organizationId: 'test-value',
          profileId: 'test-value',
          reach: 0,
          roas: 0,
          scope: 'paid',
          spendMinorUnits: 0,
          syncedAt: 'test-value',
        },
      ],
      pagination: { hasMore: true, nextCursor: 'test-value' },
      strictSeparationInvariant: 'organic_and_paid_never_blended',
    });
  });

  it('listPaidAdMetrics decodes a 400 response as BadRequestError', async () => {
    const errorWireBody = {
      _tag: 'ApiBadRequestError',
      error: {
        code: 'INVALID_REQUEST',
        hint: 'test-value',
        message: 'test-value',
        retryable: true,
      },
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.listPaidAdMetrics({
        adAccountId: 'test-value',
        cursor: 'test-value',
        limit: 'test-value',
        network: 'test-value',
        profileId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.listPaidAdMetrics({
        adAccountId: 'test-value',
        cursor: 'test-value',
        limit: 'test-value',
        network: 'test-value',
        profileId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: {
        _tag: 'ApiBadRequestError',
        error: {
          code: 'INVALID_REQUEST',
          hint: 'test-value',
          message: 'test-value',
          retryable: true,
        },
      },
    });
  });

  it('getDelta sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            data: {
              cursor: 'test-value',
              hasMore: true,
              nextCursor: 'test-value',
              organicAccounts: [
                {
                  connectionId: 'test-value',
                  deltaSeq: 0,
                  followersCount: 0,
                  followersDelta: -9007199254740991,
                  impressions: 0,
                  isFinalized: true,
                  organizationId: 'test-value',
                  platform: 'linkedin',
                  profileId: 'test-value',
                  profileViews: 0,
                  reach: 0,
                  scope: 'organic',
                  snapshotDate: 'test-value',
                  syncedAt: 'test-value',
                  views: 0,
                  websiteClicks: 0,
                },
              ],
              organicPosts: [
                {
                  avgWatchTimeMs: 0,
                  clicks: 0,
                  comments: 0,
                  completionRate: 0,
                  connectionId: 'test-value',
                  deltaSeq: 0,
                  granularity: 'day',
                  impressions: 0,
                  isFinalized: true,
                  likes: 0,
                  organizationId: 'test-value',
                  platform: 'linkedin',
                  platformPostId: 'test-value',
                  postId: 'test-value',
                  profileId: 'test-value',
                  quotes: 0,
                  reach: 0,
                  saves: 0,
                  scope: 'organic',
                  shares: 0,
                  snapshotDate: 'test-value',
                  syncedAt: 'test-value',
                  views: 0,
                  watchTimeMs: 0,
                },
              ],
              paidAds: [
                {
                  adAccountId: 'test-value',
                  adId: 'test-value',
                  adSetId: 'test-value',
                  attributionWindow: '1d_view_7d_click',
                  campaignId: 'test-value',
                  clicks: 0,
                  conversionAction: 'test-value',
                  conversionValueMinorUnits: 0,
                  conversions: 0,
                  cpcMinorUnits: 0,
                  cpmMinorUnits: 0,
                  ctr: 0,
                  currency: 'test-value',
                  day: 'test-value',
                  deltaSeq: 0,
                  impressions: 0,
                  isFinalized: true,
                  linkedPostId: 'test-value',
                  nativeBoostPostRef: 'test-value',
                  network: 'meta',
                  organizationId: 'test-value',
                  profileId: 'test-value',
                  reach: 0,
                  roas: 0,
                  scope: 'paid',
                  spendMinorUnits: 0,
                  syncedAt: 'test-value',
                },
              ],
              paidAdsIncluded: true,
              strictSeparationInvariant: 'organic_and_paid_never_blended',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.getDelta({
      adAccountId: 'test-value',
      connectionId: 'test-value',
      limit: 'test-value',
      profileId: 'test-value',
      since: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('adAccountId')).toBe('test-value');
    expect(parsedUrl.searchParams.get('connectionId')).toBe('test-value');
    expect(parsedUrl.searchParams.get('limit')).toBe('test-value');
    expect(parsedUrl.searchParams.get('profileId')).toBe('test-value');
    expect(parsedUrl.searchParams.get('since')).toBe('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      data: {
        cursor: 'test-value',
        hasMore: true,
        nextCursor: 'test-value',
        organicAccounts: [
          {
            connectionId: 'test-value',
            deltaSeq: 0,
            followersCount: 0,
            followersDelta: -9007199254740991,
            impressions: 0,
            isFinalized: true,
            organizationId: 'test-value',
            platform: 'linkedin',
            profileId: 'test-value',
            profileViews: 0,
            reach: 0,
            scope: 'organic',
            snapshotDate: 'test-value',
            syncedAt: 'test-value',
            views: 0,
            websiteClicks: 0,
          },
        ],
        organicPosts: [
          {
            avgWatchTimeMs: 0,
            clicks: 0,
            comments: 0,
            completionRate: 0,
            connectionId: 'test-value',
            deltaSeq: 0,
            granularity: 'day',
            impressions: 0,
            isFinalized: true,
            likes: 0,
            organizationId: 'test-value',
            platform: 'linkedin',
            platformPostId: 'test-value',
            postId: 'test-value',
            profileId: 'test-value',
            quotes: 0,
            reach: 0,
            saves: 0,
            scope: 'organic',
            shares: 0,
            snapshotDate: 'test-value',
            syncedAt: 'test-value',
            views: 0,
            watchTimeMs: 0,
          },
        ],
        paidAds: [
          {
            adAccountId: 'test-value',
            adId: 'test-value',
            adSetId: 'test-value',
            attributionWindow: '1d_view_7d_click',
            campaignId: 'test-value',
            clicks: 0,
            conversionAction: 'test-value',
            conversionValueMinorUnits: 0,
            conversions: 0,
            cpcMinorUnits: 0,
            cpmMinorUnits: 0,
            ctr: 0,
            currency: 'test-value',
            day: 'test-value',
            deltaSeq: 0,
            impressions: 0,
            isFinalized: true,
            linkedPostId: 'test-value',
            nativeBoostPostRef: 'test-value',
            network: 'meta',
            organizationId: 'test-value',
            profileId: 'test-value',
            reach: 0,
            roas: 0,
            scope: 'paid',
            spendMinorUnits: 0,
            syncedAt: 'test-value',
          },
        ],
        paidAdsIncluded: true,
        strictSeparationInvariant: 'organic_and_paid_never_blended',
      },
    });
  });

  it('getDelta decodes a 400 response as BadRequestError', async () => {
    const errorWireBody = {
      _tag: 'ApiBadRequestError',
      error: {
        code: 'INVALID_REQUEST',
        hint: 'test-value',
        message: 'test-value',
        retryable: true,
      },
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.getDelta({
        adAccountId: 'test-value',
        connectionId: 'test-value',
        limit: 'test-value',
        profileId: 'test-value',
        since: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.getDelta({
        adAccountId: 'test-value',
        connectionId: 'test-value',
        limit: 'test-value',
        profileId: 'test-value',
        since: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: {
        _tag: 'ApiBadRequestError',
        error: {
          code: 'INVALID_REQUEST',
          hint: 'test-value',
          message: 'test-value',
          retryable: true,
        },
      },
    });
  });

  it('listPostMetrics sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            backfillPending: false,
            data: [
              {
                avgWatchTimeMs: 0,
                clicks: 0,
                comments: 0,
                completionRate: 0,
                connectionId: 'test-value',
                deltaSeq: 0,
                granularity: 'day',
                impressions: 0,
                isFinalized: true,
                likes: 0,
                organizationId: 'test-value',
                platform: 'linkedin',
                platformPostId: 'test-value',
                postId: 'test-value',
                profileId: 'test-value',
                quotes: 0,
                reach: 0,
                saves: 0,
                scope: 'organic',
                shares: 0,
                snapshotDate: 'test-value',
                syncedAt: 'test-value',
                views: 0,
                watchTimeMs: 0,
              },
            ],
            pagination: { hasMore: true, nextCursor: 'test-value' },
            strictSeparationInvariant: 'organic_and_paid_never_blended',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.listPostMetrics({
      connectionId: 'test-value',
      cursor: 'test-value',
      limit: 'test-value',
      platform: 'test-value',
      profileId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('connectionId')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('limit')).toBe('test-value');
    expect(parsedUrl.searchParams.get('platform')).toBe('test-value');
    expect(parsedUrl.searchParams.get('profileId')).toBe('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      backfillPending: false,
      data: [
        {
          avgWatchTimeMs: 0,
          clicks: 0,
          comments: 0,
          completionRate: 0,
          connectionId: 'test-value',
          deltaSeq: 0,
          granularity: 'day',
          impressions: 0,
          isFinalized: true,
          likes: 0,
          organizationId: 'test-value',
          platform: 'linkedin',
          platformPostId: 'test-value',
          postId: 'test-value',
          profileId: 'test-value',
          quotes: 0,
          reach: 0,
          saves: 0,
          scope: 'organic',
          shares: 0,
          snapshotDate: 'test-value',
          syncedAt: 'test-value',
          views: 0,
          watchTimeMs: 0,
        },
      ],
      pagination: { hasMore: true, nextCursor: 'test-value' },
      strictSeparationInvariant: 'organic_and_paid_never_blended',
    });
  });

  it('listPostMetrics decodes a 400 response as BadRequestError', async () => {
    const errorWireBody = {
      _tag: 'ApiBadRequestError',
      error: {
        code: 'INVALID_REQUEST',
        hint: 'test-value',
        message: 'test-value',
        retryable: true,
      },
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.listPostMetrics({
        connectionId: 'test-value',
        cursor: 'test-value',
        limit: 'test-value',
        platform: 'test-value',
        profileId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(BadRequestError);
    await expect(
      service.listPostMetrics({
        connectionId: 'test-value',
        cursor: 'test-value',
        limit: 'test-value',
        platform: 'test-value',
        profileId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: {
        _tag: 'ApiBadRequestError',
        error: {
          code: 'INVALID_REQUEST',
          hint: 'test-value',
          message: 'test-value',
          retryable: true,
        },
      },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            organicPosts: {
              key: {
                comments: 0,
                impressions: 0,
                likes: 0,
                platform: 'linkedin',
                postId: 'test-value',
                saves: 0,
                shares: 0,
                socialAccountId: 'test-value',
                source: 'peal',
                syncedAt: 'test-value',
                views: 0,
              },
            },
            paidCampaigns: {
              key: {
                adAccountId: 'test-value',
                attributionWindow: '1d_view_7d_click',
                campaignId: 'test-value',
                clicks: 0,
                conversionAction: 'test-value',
                conversions: 0,
                currency: 'test-value',
                impressions: 0,
                linkedPostId: 'test-value',
                network: 'meta',
                spendCents: 0,
              },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);
    const result = await service.get({
      key: 'test-value',
      stream: 'test-value',
      version: 1,
      sig: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('stream')).toBe('test-value');
    expect(parsedUrl.searchParams.get('version')).toBe('1');
    expect(parsedUrl.searchParams.get('sig')).toBe('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['Authorization']).toBe('Bearer test-token');
    expect(result).toEqual({
      organicPosts: {
        key: {
          comments: 0,
          impressions: 0,
          likes: 0,
          platform: 'linkedin',
          postId: 'test-value',
          saves: 0,
          shares: 0,
          socialAccountId: 'test-value',
          source: 'peal',
          syncedAt: 'test-value',
          views: 0,
        },
      },
      paidCampaigns: {
        key: {
          adAccountId: 'test-value',
          attributionWindow: '1d_view_7d_click',
          campaignId: 'test-value',
          clicks: 0,
          conversionAction: 'test-value',
          conversions: 0,
          currency: 'test-value',
          impressions: 0,
          linkedPostId: 'test-value',
          network: 'meta',
          spendCents: 0,
        },
      },
    });
  });

  it('get decodes a 401 response as UnauthorizedError', async () => {
    const errorWireBody = {};
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 401,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AnalyticsClient({ baseUrl, token: 'test-token' } as BaseClientOptions);

    await expect(
      service.get({ key: 'test-value', stream: 'test-value', version: 1, sig: 'test-value' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });
});

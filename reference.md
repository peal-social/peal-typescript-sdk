# Reference

<details><summary><code>client.<a href="/src/Client.ts">acceptInvitation</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Accepts a pending workspace member invitation for the authenticated human user.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.acceptInvitation({
  input: {
    email: 'email',
    invitationId: 'invitationId',
    userId: 'userId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.AcceptInvitationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">approveChange</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Human-owner-only approval of a pending Meta or Google Ads Change Sheet proposal. Reads authoritative account status and spend ceilings server-side, executes the change live, and verifies post-write state.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.approveChange({
  commandId: 'cmd_approve_prop_meta_01',
  consistency: 'strong',
  input: {
    adAccountId: 'ad_meta_northstar',
    proposalId: 'prop_meta_01',
    remainingDaysInMonth: 15,
    workspaceId: 'ws_northstar',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ApproveAdChangeRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">cancel</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancels a draft, in-review, or scheduled post before dispatch without deleting its audit trail.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.cancel({
  input: {
    postId: 'postId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.CancelPostRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">cancelSubscription</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Human-owner-only 1-click self-serve cancellation at the end of the current billing period.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.cancelSubscription({
  input: {
    cancelImmediately: true,
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.CancelSubscriptionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">changeMemberRole</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates a workspace member's RBAC role (`owner`, `editor`, or `approver`).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.changeMemberRole({
  input: {
    role: 'owner',
    userId: 'userId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ChangeMemberRoleRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">configureWrites</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Human-owner-only toggle to opt a connected Meta or Google Ad account out of read-only mode and configure its daily budget ceiling.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.configureWrites({
  input: {
    adAccountId: 'adAccountId',
    dailyBudgetCapCents: 1534128961963981,
    enableWrites: true,
    monthlySpendCeilingCents: 7310641857767144,
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ConfigureAdAccountWritesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">configureSlots</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Configures recurring weekly publishing slots in the workspace timezone for queue-based scheduling.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.configureSlots({
  input: {
    slots: [
      {
        dayOfWeek: 123,
        time: {
          hour: 8,
          minute: 48,
        },
      },
    ],
    timeZone: 'timeZone',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ConfigureQueueSlotsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">configureXGuardrail</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Configures the workspace X API billing mode (`includedAllowance`, `atCostCapped`, or `byoApp`) and monthly spend cap.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.configureXGuardrail({
  input: {
    mode: 'includedAllowance',
    monthlyCapCents: 3922455472258040.5,
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ConfigureXGuardrailRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">connectAccount</a>({ ...params }) -> Peal.ConnectAdAccountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Connects a Meta Ads or Google Ads account. All ad accounts start in read-only mode by default.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.connectAccount({
  input: {
    adAccountId: 'adAccountId',
    defaultAttributionWindow: '1d_view_7d_click',
    displayName: 'displayName',
    externalAccountId: 'externalAccountId',
    network: 'meta',
    vaultRef: 'vaultRef',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ConnectAdAccountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">connect</a>({ ...params }) -> Peal.ConnectSocialAccountResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Connects one of the 8 supported social networks (LinkedIn, X, Instagram, Facebook, TikTok, YouTube, Threads, Bluesky) via OAuth.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.connect({
  input: {
    displayName: 'displayName',
    externalAccountId: 'externalAccountId',
    handle: 'handle',
    loginKind: 'instagramLogin',
    platform: 'linkedin',
    socialAccountId: 'socialAccountId',
    tokenExpiresAt: 'tokenExpiresAt',
    vaultRef: 'vaultRef',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ConnectSocialAccountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">createConnectLink</a>({ ...params }) -> Peal.CreateConnectLinkResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Generates a scoped, zero-password `/connect/:token` link so agency clients can authorize social accounts directly via OAuth.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.createConnectLink({
  commandId: 'cmd_connect_link_01',
  input: {
    allowedAdNetworks: ['meta'],
    allowedPlatforms: ['linkedin', 'instagram', 'tiktok'],
    connectLinkId: 'lnk_northstar_q4',
    expiresAt: '2026-12-30T23:59:59.000Z',
    label: 'Northstar Q4 Client Onboarding',
    maxUses: 5,
    tokenDigest: 'sha256_demo_digest_northstar_q4',
    workspaceId: 'ws_northstar',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.CreateConnectLinkRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">create</a>({ ...params }) -> Peal.CreatePostResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a multi-network social post draft validated against each network's live text, media, and Peal Cloud X link-post blocking rules.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.create({
  commandId: 'cmd_create_post_q4_launch',
  consistency: 'strong',
  input: {
    idempotencyKey: 'release_2026_12_15',
    parts: [
      {
        mediaIds: ['med_img_03'],
        text: 'Shipping Peal V2 with native Effect 4 publishing, zero-recompression uploads, and human-approved Ads Change Sheets.',
      },
    ],
    postId: 'post_q4_launch',
    targets: [
      {
        platform: 'linkedin',
        socialAccountId: 'conn_li_northstar',
        targetId: 'tgt_li_01',
      },
      {
        platform: 'x',
        socialAccountId: 'conn_x_northstar',
        targetId: 'tgt_x_01',
      },
      {
        platform: 'bluesky',
        socialAccountId: 'conn_bsky_northstar',
        targetId: 'tgt_bsky_01',
      },
    ],
    workspaceId: 'ws_northstar',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.CreatePostRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">createBatch</a>({ ...params }) -> Peal.CreateReviewBatchResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a zero-login `/review/:token` weekly approval link so clients can approve or request changes from mobile with no Peal account.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.createBatch({
  commandId: 'cmd_review_batch_wk51',
  input: {
    expiresAt: '2026-12-22T23:59:59.000Z',
    postIds: ['post_q4_launch'],
    reviewBatchId: 'rev_wk51_northstar',
    title: 'Week of Dec 15–21',
    tokenDigest: 'sha256_demo_review_wk51',
    workspaceId: 'ws_northstar',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.CreateReviewBatchRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">create</a>({ ...params }) -> Peal.CreateWorkspaceResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new Peal workspace owned by the authenticated user with its canonical IANA timezone.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.create({
  input: {
    name: 'name',
    ownerId: 'ownerId',
    slug: 'slug',
    timeZone: 'timeZone',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.CreateWorkspaceRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">delete</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes a media asset from the workspace library and deletes its stored bytes.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.delete({
  input: {
    mediaId: 'mediaId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.DeleteMediaAssetRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">disconnectAccount</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Disconnects a Meta Ads or Google Ads account and revokes its stored vault credentials.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.disconnectAccount({
  input: {
    adAccountId: 'adAccountId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.DisconnectAdAccountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">disconnect</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Disconnects a social connection and erases its encrypted OAuth tokens from the workspace vault.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.disconnect({
  input: {
    socialAccountId: 'socialAccountId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.DisconnectSocialAccountRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">erase</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Human-owner-only GDPR self-serve erasure of the workspace, scheduled posts, OAuth vault tokens, and analytics profiles.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.erase({
  input: {
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.EraseWorkspaceRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">inviteMember</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Invites a teammate to the workspace with zero per-seat surcharges (`owner`, `editor`, or `approver`).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.inviteMember({
  input: {
    email: 'email',
    invitationId: 'invitationId',
    role: 'owner',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.InviteMemberRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">issueApiKey</a>({ ...params }) -> Peal.IssueApiKeyResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Issues a scoped workspace API key (`PEAL_API_KEY`) for SDK, CLI, or MCP automation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.issueApiKey({
  input: {
    apiKeyId: 'apiKeyId',
    digest: 'digest',
    label: 'label',
    prefix: 'prefix',
    scopes: ['workspace:read'],
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.IssueApiKeyRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">markReady</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Marks a direct-to-S3 presigned upload complete and records its verified dimensions and alt text without cloud re-compression.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.markReady({
  input: {
    byteSize: 2153591281677254,
    durationMs: 249638168041556,
    height: 6152395559616229,
    mediaId: 'mediaId',
    sha256: 'sha256',
    width: 1218591548562216,
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.MarkMediaReadyRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">proposeChange</a>({ ...params }) -> Peal.ProposeAdChangeResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a safety-first Ads Change Sheet proposal (budget, status, schedule, or boost). Safe for AI agents; requires human owner approval before executing.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.proposeChange({
  commandId: 'cmd_propose_meta_01',
  input: {
    adAccountId: 'ad_meta_northstar',
    campaignId: 'cmp_meta_retarg',
    currentValue: '$100/day',
    estimatedDailySpendDeltaCents: 2000,
    field: 'dailyBudgetUsd',
    kind: 'updateBudget',
    linkedPostId: 'linkedPostId',
    network: 'meta',
    proposalId: 'prop_meta_01',
    proposedDailyBudgetCents: 12000,
    proposedValue: '$120/day',
    rationale: '7-day click ROAS reached 3.8x with zero frequency fatigue.',
    targetRef: 'adset_q4_retarg',
    workspaceId: 'ws_northstar',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ProposeAdChangeRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">recordDecision</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Records an `approved` or `changesRequested` client decision on a post in a review batch.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.recordDecision({
  input: {
    comment: 'comment',
    decision: 'approved',
    postId: 'postId',
    reviewBatchId: 'reviewBatchId',
    reviewerName: 'reviewerName',
    tokenDigest: 'tokenDigest',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RecordReviewDecisionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">register</a>({ ...params }) -> Peal.RegisterWebhookEndpointResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Registers an outbound Standard Webhooks endpoint signed with HMAC-SHA256 (`webhook-id`, `webhook-timestamp`, `webhook-signature`).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.register({
  commandId: 'cmd_register_hook_01',
  input: {
    endpointId: 'wh_northstar_ops',
    events: [
      'post.published',
      'post.failed',
      'social_account.reconnect_required',
      'ad_change.proposed',
      'ad_change.updated',
    ],
    secret: 'whsec_northstar_demo_signing_key',
    url: 'https://hooks.northstar.example/peal',
    workspaceId: 'ws_northstar',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RegisterWebhookEndpointRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">rejectChange</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Human-owner-only rejection of a pending Ads Change Sheet proposal with an audit note.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rejectChange({
  input: {
    proposalId: 'proposalId',
    reason: 'reason',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RejectAdChangeRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">removeMember</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Removes a member from the workspace and revokes access.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.removeMember({
  input: {
    userId: 'userId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RemoveMemberRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">removePaymentMethod</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Human-owner-only 1-click removal of the stored payment method on file.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.removePaymentMethod({
  input: {
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RemovePaymentMethodRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">rename</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Renames the workspace display label.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rename({
  input: {
    name: 'name',
    timeZone: 'timeZone',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RenameWorkspaceRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">reserveUpload</a>({ ...params }) -> Peal.ReserveMediaUploadResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Reserves a zero-recompression direct S3-compatible media upload and validates MIME type and byte size limits upfront.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.reserveUpload({
  commandId: 'cmd_reserve_media_01',
  input: {
    byteSize: 28400000,
    contentType: 'video/mp4',
    fileName: 'warehouse-reel-v3-original.mp4',
    mediaId: 'med_reel_q4',
    storageKey: 'ws_northstar/med_reel_q4/warehouse-reel-v3-original.mp4',
    workspaceId: 'ws_northstar',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ReserveMediaUploadRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">review</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Approves or requests revisions on a post awaiting workspace review.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.review({
  input: {
    comment: 'comment',
    decision: 'approved',
    postId: 'postId',
    reviewerName: 'reviewerName',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.ReviewPostRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">revokeApiKey</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Immediately revokes a scoped workspace API key.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.revokeApiKey({
  input: {
    apiKeyId: 'apiKeyId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RevokeApiKeyRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">revokeConnectLink</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Revokes a client `/connect/:token` OAuth link.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.revokeConnectLink({
  input: {
    connectLinkId: 'connectLinkId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RevokeConnectLinkRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">revokeInvitation</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Revokes a pending workspace member invitation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.revokeInvitation({
  input: {
    invitationId: 'invitationId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RevokeInvitationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">revokeBatch</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Revokes a client `/review/:token` weekly approval link.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.revokeBatch({
  input: {
    reviewBatchId: 'reviewBatchId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RevokeReviewBatchRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">revoke</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Revokes an outbound webhook endpoint and stops deliveries.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.revoke({
  input: {
    endpointId: 'endpointId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RevokeWebhookEndpointRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">rollbackChange</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Human-owner-only 1-click rollback that restores the exact pre-change Meta or Google Ads state captured on the Change Sheet.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rollbackChange({
  commandId: 'cmd_rollback_prop_meta_01',
  consistency: 'strong',
  input: {
    proposalId: 'prop_meta_01',
    workspaceId: 'ws_northstar',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.RollbackAdChangeRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">schedule</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Schedules a validated post for exact-timestamp or queue-slot publishing across all selected networks.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.schedule({
  commandId: 'cmd_schedule_post_q4_launch',
  consistency: 'strong',
  input: {
    postId: 'post_q4_launch',
    scheduledAt: '2026-12-18T15:00:00.000Z',
    timeZone: 'America/New_York',
    workspaceId: 'ws_northstar',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.SchedulePostRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">setXAnalyticsOptIn</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Opts an X connection in or out of post-level X analytics reads ($0.005/call X API cost; off by default).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.setXAnalyticsOptIn({
  input: {
    enabled: true,
    socialAccountId: 'socialAccountId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.SetXAnalyticsOptInRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">submitForReview</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Moves a draft post into `inReview` so internal approvers or external clients can sign off before publishing.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.submitForReview({
  input: {
    postId: 'postId',
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.SubmitPostForReviewRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">update</a>({ ...params }) -> Peal.CommandReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Updates copy, media attachments, first comment, thread parts, or targets on an existing post draft.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.update({
  input: {
    parts: [
      {
        mediaIds: ['mediaIds'],
        text: 'text',
      },
    ],
    postId: 'postId',
    targets: [
      {
        platform: 'linkedin',
        socialAccountId: 'socialAccountId',
        targetId: 'targetId',
      },
    ],
    workspaceId: 'workspaceId',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.UpdatePostRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">get</a>({ ...params }) -> Peal.GetFernRootResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Reads the workspace's connected Meta/Google Ads accounts and Change Sheet queue. Pass `stream` and `version` from a command receipt for read-your-writes consistency.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.get({
  key: 'key',
  stream: 'stream',
  version: 3,
  sig: 'sig',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.GetAdsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">watch</a>({ ...params }) -> core.Stream&lt;Peal.WatchFernRootResponse&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Streams real-time Server-Sent Events (SSE) whenever connected ad accounts or Ads Change Sheets update.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.watch({
  key: 'key',
});
for await (const item of response) {
  console.log(item);
}
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.WatchAdsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">get</a>({ ...params }) -> Peal.GetFernRootResponse1</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Reads strictly separated organic (Peal + Native Day-1) and paid (Meta + Google Ads with explicit attribution windows) analytics for a workspace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.get({
  key: 'key',
  stream: 'stream',
  version: 9,
  sig: 'sig',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.GetAnalyticsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">get</a>({ ...params }) -> Peal.GetFernRootResponse2</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Reads workspace OAuth connections, token expiry health, and active client connect links.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.get({
  key: 'key',
  stream: 'stream',
  version: 8,
  sig: 'sig',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.GetConnectionsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">watch</a>({ ...params }) -> core.Stream&lt;Peal.WatchFernRootResponse1&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Streams real-time Server-Sent Events (SSE) for social connections, token expiry warnings, and reconnects.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.watch({
  key: 'key',
});
for await (const item of response) {
  console.log(item);
}
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.WatchConnectionsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">getEntitlements</a>({ ...params }) -> Peal.GetEntitlementsFernRootResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Reads the workspace's active plan tier, flat USD limits, and monthly X API standard/link post usage.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.getEntitlements({
  key: 'key',
  stream: 'stream',
  version: 8,
  sig: 'sig',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.GetEntitlementsBillingRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">getKeys</a>({ ...params }) -> Peal.GetKeysFernRootResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists active and revoked API keys issued for the workspace (secrets are never returned after creation).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.getKeys({
  key: 'key',
  stream: 'stream',
  version: 10,
  sig: 'sig',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.GetKeysWorkspacesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">getMembers</a>({ ...params }) -> Peal.GetMembersFernRootResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Lists workspace members, roles (`owner`, `editor`, `approver`), and pending invitations.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.getMembers({
  key: 'key',
  stream: 'stream',
  version: 10,
  sig: 'sig',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.GetMembersWorkspacesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">get</a>({ ...params }) -> Peal.GetFernRootResponse3</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Reads all drafts, in-review, scheduled, published, and preserved-draft failed posts for a workspace. Supports `stream` + `version` read-your-writes cursors.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.get({
  key: 'key',
  stream: 'stream',
  version: 4,
  sig: 'sig',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.GetPostsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">watch</a>({ ...params }) -> core.Stream&lt;Peal.WatchFernRootResponse2&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Streams real-time Server-Sent Events (SSE) as posts transition through review, scheduling, live verification, or failure recovery.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.watch({
  key: 'key',
});
for await (const item of response) {
  console.log(item);
}
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.WatchPostsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.<a href="/src/Client.ts">get</a>({ ...params }) -> Peal.GetFernRootResponse4</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Reads active weekly client `/review/:token` batches and recorded approval/revision decisions.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.get({
  key: 'key',
  stream: 'stream',
  version: 123,
  sig: 'sig',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Peal.GetReviewsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `_FernRoot_Client.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

# Peal TypeScript Library

[![fern shield](https://img.shields.io/badge/%F0%9F%8C%BF-Built%20with%20Fern-brightgreen)](https://buildwithfern.com?utm_source=github&utm_medium=github&utm_campaign=readme&utm_source=Peal%2FTypeScript)
[![npm shield](https://img.shields.io/npm/v/@peal-social/sdk)](https://www.npmjs.com/package/@peal-social/sdk)

Official Apache-2.0 SDK for **Peal** — the open-source social media scheduling (LinkedIn, X, Instagram, Facebook, TikTok, YouTube, Threads, Bluesky) and Meta/Google Ads control plane for teams and AI agents.

Set `PEAL_API_KEY` in your environment (or pass `token` to the client constructor), and point `baseUrl` / `base_url` at your own instance when self-hosting.


## Table of Contents

- [Documentation](#documentation)
- [Installation](#installation)
- [Reference](#reference)
- [Read Your Own Writes](#read-your-own-writes)
- [Verify Webhooks](#verify-webhooks)
- [Ad Changes Need A Person](#ad-changes-need-a-person)
- [Use A SelfHosted Server](#use-a-selfhosted-server)
- [Usage](#usage)
- [Environments](#environments)
- [Request and Response Types](#request-and-response-types)
- [Exception Handling](#exception-handling)
- [Streaming Response](#streaming-response)
- [Advanced](#advanced)
  - [Subpackage Exports](#subpackage-exports)
  - [Additional Headers](#additional-headers)
  - [Additional Query String Parameters](#additional-query-string-parameters)
  - [Retries](#retries)
  - [Timeouts](#timeouts)
  - [Aborting Requests](#aborting-requests)
  - [Access Raw Response Data](#access-raw-response-data)
  - [Logging](#logging)
  - [Custom Fetch](#custom-fetch)
  - [Custom Fetcher](#custom-fetcher)
  - [Runtime Compatibility](#runtime-compatibility)
- [Contributing](#contributing)

## Documentation

API reference documentation is available [here](https://peal.social/docs/sdk-and-api).

## Installation

```sh
npm i -s @peal-social/sdk
```

## Reference

A full reference for this library is available [here](./reference.md).

## Read your own writes

Every write returns a receipt. Pass its `stream` and `version` to a read to be sure the result includes that write:

```typescript
const receipt = await client.posts.create({ input });

const view = await client.posts.get("ws_northstar", {
  stream: receipt.stream,
  version: receipt.version,
});
```


## Verify webhooks

Check that a request came from Peal before you use it. Pass the raw body, before any JSON parsing:

```typescript
const event = await client.webhooks.constructEvent(
  await request.text(),
  request.headers,
  process.env.PEAL_WEBHOOK_SECRET ?? "",
);
```

It throws `PealWebhookVerificationError` if the signature is wrong or the request is more than five minutes old.


## Ad changes need a person

An API key can propose an ad change with `client.ads.proposeChange`. Approving, rejecting and rolling back need a signed-in person, so those calls fail with a `403` for an API key.


## Use a self-hosted server

Set `PEAL_BASE_URL`, or pass the address:

```typescript
const client = new PealClient({ baseUrl: "https://peal.example.com" });
```


## Usage

Instantiate and use the client with the following:

```typescript
import { PealClient } from "@peal-social/sdk";

const client = new PealClient({ token: "YOUR_TOKEN", xPostHogSessionId: "YOUR_X_POST_HOG_SESSION_ID" });
await client.posts.create({
    commandId: "cmd_create_post_q4_launch",
    consistency: "strong",
    input: {
        idempotencyKey: "release_2026_12_15",
        parts: [{
                mediaIds: ["med_img_03"],
                text: "Our winter blend is back."
            }],
        postId: "post_q4_launch",
        targets: [{
                platform: "linkedin",
                socialAccountId: "conn_li_northstar",
                targetId: "tgt_li_01"
            }, {
                platform: "x",
                socialAccountId: "conn_x_northstar",
                targetId: "tgt_x_01"
            }, {
                platform: "bluesky",
                socialAccountId: "conn_bsky_northstar",
                targetId: "tgt_bsky_01"
            }],
        title: "Peal V2 Launch Announcement",
        workspaceId: "ws_northstar"
    }
});
```

## Environments

This SDK allows you to configure different environments for API requests.

```typescript
import { PealClient, PealEnvironment } from "@peal-social/sdk";

const client = new PealClient({
    environment: PealEnvironment.Production,
});
```

## Request and Response Types

The SDK exports all request and response types as TypeScript interfaces. Simply import them with the
following namespace:

```typescript
import { Peal } from "@peal-social/sdk";

const request: Peal.AcceptInvitationRequest = {
    ...
};
```

## Exception Handling

When the API returns a non-success status code (4xx or 5xx response), a subclass of the following error
will be thrown.

```typescript
import { PealError } from "@peal-social/sdk";

try {
    await client.posts.create(...);
} catch (err) {
    if (err instanceof PealError) {
        console.log(err.statusCode);
        console.log(err.message);
        console.log(err.body);
        console.log(err.rawResponse);
    }
}
```

## Streaming Response

Some endpoints return streaming responses instead of returning the full response at once.
The SDK uses async iterators, so you can consume the responses using a `for await...of` loop.

```typescript
import { PealClient } from "@peal-social/sdk";

const client = new PealClient({ token: "YOUR_TOKEN", xPostHogSessionId: "YOUR_X_POST_HOG_SESSION_ID" });
const response = await client.ads.watch("key");
for await (const item of response) {
    console.log(item);
}
```

## Advanced

### Subpackage Exports

This SDK supports direct imports of subpackage clients, which allows JavaScript bundlers to tree-shake and include only the imported subpackage code. This results in much smaller bundle sizes.

```typescript
import { WorkspacesClient } from '@peal-social/sdk/workspaces';

const client = new WorkspacesClient({...});
```

### Additional Headers

If you would like to send additional headers as part of the request, use the `headers` request option.

```typescript
import { PealClient } from "@peal-social/sdk";

const client = new PealClient({
    ...
    headers: {
        'X-Custom-Header': 'custom value'
    }
});

const response = await client.posts.create(..., {
    headers: {
        'X-Custom-Header': 'custom value'
    }
});
```

### Additional Query String Parameters

If you would like to send additional query string parameters as part of the request, use the `queryParams` request option.

```typescript
const response = await client.posts.create(..., {
    queryParams: {
        'customQueryParamKey': 'custom query param value'
    }
});
```

### Retries

The SDK is instrumented with automatic retries with exponential backoff. A request will be retried as long
as the request is deemed retryable and the number of retry attempts has not grown larger than the configured
retry limit (default: 2).

A request is deemed retryable when any of the following HTTP status codes is returned:

- [408](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/408) (Timeout)
- [429](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/429) (Too Many Requests)
- [5XX](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status#server_error_responses) (All server errors, including 500)


Use the `maxRetries` request option to configure this behavior.

```typescript
const response = await client.posts.create(..., {
    maxRetries: 0 // override maxRetries at the request level
});
```

### Timeouts

The SDK defaults to a 60 second timeout. Use the `timeoutInSeconds` option to configure this behavior.

```typescript
const response = await client.posts.create(..., {
    timeoutInSeconds: 30 // override timeout to 30s
});
```

### Aborting Requests

The SDK allows users to abort requests at any point by passing in an abort signal.

```typescript
const controller = new AbortController();
const response = await client.posts.create(..., {
    abortSignal: controller.signal
});
controller.abort(); // aborts the request
```

### Access Raw Response Data

The SDK provides access to raw response data, including headers, through the `.withRawResponse()` method.
The `.withRawResponse()` method returns a promise that results to an object with a `data` and a `rawResponse` property.

```typescript
const { data, rawResponse } = await client.posts.create(...).withRawResponse();

console.log(data);
console.log(rawResponse.headers.get('X-My-Header'));
```

### Logging

The SDK supports logging. You can configure the logger by passing in a `logging` object to the client options.

```typescript
import { PealClient, logging } from "@peal-social/sdk";

const client = new PealClient({
    ...
    logging: {
        level: logging.LogLevel.Debug, // defaults to logging.LogLevel.Info
        logger: new logging.ConsoleLogger(), // defaults to ConsoleLogger
        silent: false, // defaults to true, set to false to enable logging
    }
});
```
The `logging` object can have the following properties:
- `level`: The log level to use. Defaults to `logging.LogLevel.Info`.
- `logger`: The logger to use. Defaults to a `logging.ConsoleLogger`.
- `silent`: Whether to silence the logger. Defaults to `true`.

The `level` property can be one of the following values:
- `logging.LogLevel.Debug`
- `logging.LogLevel.Info`
- `logging.LogLevel.Warn`
- `logging.LogLevel.Error`

To provide a custom logger, you can pass in an object that implements the `logging.ILogger` interface.

<details>
<summary>Custom logger examples</summary>

Here's an example using the popular `winston` logging library.
```ts
import { logging } from "@peal-social/sdk";
import winston from 'winston';

const winstonLogger = winston.createLogger({...});

const logger: logging.ILogger = {
    debug: (msg, ...args) => winstonLogger.debug(msg, ...args),
    info: (msg, ...args) => winstonLogger.info(msg, ...args),
    warn: (msg, ...args) => winstonLogger.warn(msg, ...args),
    error: (msg, ...args) => winstonLogger.error(msg, ...args),
};
```

Here's an example using the popular `pino` logging library.

```ts
import { logging } from "@peal-social/sdk";
import pino from 'pino';

const pinoLogger = pino({...});

const logger: logging.ILogger = {
  debug: (msg, ...args) => pinoLogger.debug(args, msg),
  info: (msg, ...args) => pinoLogger.info(args, msg),
  warn: (msg, ...args) => pinoLogger.warn(args, msg),
  error: (msg, ...args) => pinoLogger.error(args, msg),
};
```
</details>


### Custom Fetch

The SDK provides a low-level `fetch` method for making custom HTTP requests while still
benefiting from SDK-level configuration like authentication, retries, timeouts, and logging.
This is useful for calling API endpoints not yet supported in the SDK.

```typescript
const response = await client.fetch("/v1/custom/endpoint", {
    method: "GET",
}, {
    timeoutInSeconds: 30,
    maxRetries: 3,
    headers: {
        "X-Custom-Header": "custom-value",
    },
});

const data = await response.json();
```

### Custom Fetcher

The SDK provides a way for you to customize the underlying HTTP client / Fetch function. If you're running in an
unsupported environment, this provides a way for you to break glass and ensure the SDK works.

```typescript
import { PealClient } from "@peal-social/sdk";

const client = new PealClient({
    ...
    fetcher: // provide your implementation here
});
```

### Runtime Compatibility


The SDK works in the following runtimes:



- Node.js 18+
- Vercel
- Cloudflare Workers
- Deno v1.25+
- Bun 1.0+
- React Native


The client reads default credentials from environment variables through `process.env`, which is only
defined in Node.js-compatible runtimes. To construct the client in runtimes that don't define `process`
(for example Cloudflare Workers or browsers), pass the credentials explicitly or generate the SDK with
`guardProcessEnvAccess: true`.



## Contributing

While we value open-source contributions to this SDK, this library is generated programmatically.
Additions made directly to this library would have to be moved over to our generation code,
otherwise they would be overwritten upon the next generated release. Feel free to open a PR as
a proof of concept, but know that we will not be able to merge it as-is. We suggest opening
an issue first to discuss with us!

On the other hand, contributions to the README are always very welcome!

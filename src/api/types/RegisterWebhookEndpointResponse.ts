import * as core from '../../core';
import {
  StreamCommit,
  streamCommit,
  streamCommitRequest,
  streamCommitResponse,
} from './StreamCommit';
import {
  RegisterWebhookEndpointResponseReply,
  registerWebhookEndpointResponseReply,
  registerWebhookEndpointResponseReplyRequest,
  registerWebhookEndpointResponseReplyResponse,
} from './RegisterWebhookEndpointResponseReply';

/**
 * Commit receipt and typed reply returned by RegisterWebhookEndpoint.
 */
export interface RegisterWebhookEndpointResponse {
  /** All event streams touched by this command. */
  commits: StreamCommit[];
  reply: RegisterWebhookEndpointResponseReply;
  /** Optional signed consistency token. */
  sig?: string | null;
  /** Primary aggregate stream identifier. */
  stream: string;
  /** Committed monotonic stream version. */
  version: number;
}

export namespace RegisterWebhookEndpointResponse {
  export interface Reply {
    endpointId: RegisterWebhookEndpointResponseReply['endpointId'];
  }
}

/**
 * Cast schema for the RegisterWebhookEndpointResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const registerWebhookEndpointResponse =
  core.cast.identity<RegisterWebhookEndpointResponse>();

/**
 * Cast schema for mapping API responses to the RegisterWebhookEndpointResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const registerWebhookEndpointResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['commits', 'reply', 'sig', 'stream', 'version']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      commits: Array.isArray(raw['commits'])
        ? (raw['commits'] as any[]).map((v: any) => (v == null ? v : streamCommitResponse.parse(v)))
        : (raw['commits'] as any),
      reply:
        raw['reply'] == null
          ? raw['reply']
          : registerWebhookEndpointResponseReplyResponse.parse(raw['reply']),
      sig: raw['sig'],
      stream: raw['stream'],
      version: raw['version'],
    };
  },
  ['commits', 'reply', 'stream', 'version'],
);

/**
 * Cast schema for mapping the RegisterWebhookEndpointResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const registerWebhookEndpointResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      commits: Array.isArray(raw['commits'])
        ? (raw['commits'] as any[]).map((v: any) => (v == null ? v : streamCommitRequest.parse(v)))
        : (raw['commits'] as any),
      reply:
        raw['reply'] == null
          ? raw['reply']
          : registerWebhookEndpointResponseReplyRequest.parse(raw['reply']),
      sig: raw['sig'],
      stream: raw['stream'],
      version: raw['version'],
    };
  },
  ['commits', 'reply', 'stream', 'version'],
);

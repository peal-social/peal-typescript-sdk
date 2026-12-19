import * as core from '../../core';
import {
  StreamCommit,
  streamCommit,
  streamCommitRequest,
  streamCommitResponse,
} from './StreamCommit';
import {
  ProposeAdChangeResponseReply,
  proposeAdChangeResponseReply,
  proposeAdChangeResponseReplyRequest,
  proposeAdChangeResponseReplyResponse,
} from './ProposeAdChangeResponseReply';

/**
 * Commit receipt and typed reply returned by ProposeAdChange.
 */
export interface ProposeAdChangeResponse {
  /** All event streams touched by this command. */
  commits: StreamCommit[];
  reply: ProposeAdChangeResponseReply;
  /** Optional signed consistency token. */
  sig?: string | null;
  /** Primary aggregate stream identifier. */
  stream: string;
  /** Committed monotonic stream version. */
  version: number;
}

export namespace ProposeAdChangeResponse {
  export interface Reply {
    proposalId: ProposeAdChangeResponseReply['proposalId'];
  }
}

/**
 * Cast schema for the ProposeAdChangeResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const proposeAdChangeResponse = core.cast.identity<ProposeAdChangeResponse>();

/**
 * Cast schema for mapping API responses to the ProposeAdChangeResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const proposeAdChangeResponseResponse = core.cast.object(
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
          : proposeAdChangeResponseReplyResponse.parse(raw['reply']),
      sig: raw['sig'],
      stream: raw['stream'],
      version: raw['version'],
    };
  },
  ['commits', 'reply', 'stream', 'version'],
);

/**
 * Cast schema for mapping the ProposeAdChangeResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const proposeAdChangeResponseRequest = core.cast.object(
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
          : proposeAdChangeResponseReplyRequest.parse(raw['reply']),
      sig: raw['sig'],
      stream: raw['stream'],
      version: raw['version'],
    };
  },
  ['commits', 'reply', 'stream', 'version'],
);

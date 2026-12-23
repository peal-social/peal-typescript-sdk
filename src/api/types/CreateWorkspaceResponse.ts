import * as core from '../../core';
import {
  StreamCommit,
  streamCommit,
  streamCommitRequest,
  streamCommitResponse,
} from './StreamCommit';
import {
  CreateWorkspaceResponseReply,
  createWorkspaceResponseReply,
  createWorkspaceResponseReplyRequest,
  createWorkspaceResponseReplyResponse,
} from './CreateWorkspaceResponseReply';

/**
 * Commit receipt and typed reply returned by CreateWorkspace.
 */
export interface CreateWorkspaceResponse {
  /** All event streams touched by this command. */
  commits: StreamCommit[];
  reply: CreateWorkspaceResponseReply;
  /** Optional signed consistency token. */
  sig?: string | null;
  /** Primary aggregate stream identifier. */
  stream: string;
  /** Committed monotonic stream version. */
  version: number;
}

export namespace CreateWorkspaceResponse {
  export interface Reply {
    workspaceId: CreateWorkspaceResponseReply['workspaceId'];
  }
}

/**
 * Cast schema for the CreateWorkspaceResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createWorkspaceResponse = core.cast.identity<CreateWorkspaceResponse>();

/**
 * Cast schema for mapping API responses to the CreateWorkspaceResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createWorkspaceResponseResponse = core.cast.object(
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
          : createWorkspaceResponseReplyResponse.parse(raw['reply']),
      sig: raw['sig'],
      stream: raw['stream'],
      version: raw['version'],
    };
  },
  ['commits', 'reply', 'stream', 'version'],
);

/**
 * Cast schema for mapping the CreateWorkspaceResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createWorkspaceResponseRequest = core.cast.object(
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
          : createWorkspaceResponseReplyRequest.parse(raw['reply']),
      sig: raw['sig'],
      stream: raw['stream'],
      version: raw['version'],
    };
  },
  ['commits', 'reply', 'stream', 'version'],
);

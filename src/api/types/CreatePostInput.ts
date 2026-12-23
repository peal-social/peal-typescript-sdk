import * as core from '../../core';
import {
  CreatePostInputPartsItem,
  createPostInputPartsItem,
  createPostInputPartsItemRequest,
  createPostInputPartsItemResponse,
} from './CreatePostInputPartsItem';
import {
  CreatePostInputTargetsItem,
  createPostInputTargetsItem,
  createPostInputTargetsItemRequest,
  createPostInputTargetsItemResponse,
} from './CreatePostInputTargetsItem';
import { CreatePostInputParts } from './CreatePostInputParts';
import { CreatePostInputTargets } from './CreatePostInputTargets';
import { CreatePostInputTargetsItemOverrideParts } from './CreatePostInputTargetsItemOverrideParts';
import { CreatePostInputTargetsItemOverridePartsItem } from './CreatePostInputTargetsItemOverridePartsItem';

export interface CreatePostInput {
  idempotencyKey: string;
  parts: CreatePostInputPartsItem[];
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  postId: string;
  targets: CreatePostInputTargetsItem[];
  /** Internal title shown in Peal and on client review links. Never published to a platform. Omit on update to keep the current title; send an empty string to clear it. */
  title?: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

export namespace CreatePostInput {
  export type Parts = CreatePostInputParts;
  export namespace Parts {
    export type Item = CreatePostInputPartsItem;
  }
  export type Targets = CreatePostInputTargets;
  export namespace Targets {
    export type Item = CreatePostInputTargetsItem;
    export namespace Item {
      export type OverrideParts = CreatePostInputTargetsItemOverrideParts;
      export namespace OverrideParts {
        export type Item = CreatePostInputTargetsItemOverridePartsItem;
      }
    }
  }
}

/**
 * Cast schema for the CreatePostInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createPostInput = core.cast.identity<CreatePostInput>();

/**
 * Cast schema for mapping API responses to the CreatePostInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createPostInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'idempotencyKey',
      'parts',
      'postId',
      'targets',
      'title',
      'workspaceId',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      idempotencyKey: raw['idempotencyKey'],
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : createPostInputPartsItemResponse.parse(v),
          )
        : (raw['parts'] as any),
      postId: raw['postId'],
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : createPostInputTargetsItemResponse.parse(v),
          )
        : (raw['targets'] as any),
      title: raw['title'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['idempotencyKey', 'parts', 'postId', 'targets', 'workspaceId'],
);

/**
 * Cast schema for mapping the CreatePostInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createPostInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      idempotencyKey: raw['idempotencyKey'],
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : createPostInputPartsItemRequest.parse(v),
          )
        : (raw['parts'] as any),
      postId: raw['postId'],
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : createPostInputTargetsItemRequest.parse(v),
          )
        : (raw['targets'] as any),
      title: raw['title'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['idempotencyKey', 'parts', 'postId', 'targets', 'workspaceId'],
);

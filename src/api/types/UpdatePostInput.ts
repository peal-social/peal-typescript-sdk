import * as core from '../../core';
import {
  UpdatePostInputPartsItem,
  updatePostInputPartsItem,
  updatePostInputPartsItemRequest,
  updatePostInputPartsItemResponse,
} from './UpdatePostInputPartsItem';
import {
  UpdatePostInputTargetsItem,
  updatePostInputTargetsItem,
  updatePostInputTargetsItemRequest,
  updatePostInputTargetsItemResponse,
} from './UpdatePostInputTargetsItem';
import { UpdatePostInputParts } from './UpdatePostInputParts';
import { UpdatePostInputTargets } from './UpdatePostInputTargets';
import { UpdatePostInputTargetsItemOverrideParts } from './UpdatePostInputTargetsItemOverrideParts';
import { UpdatePostInputTargetsItemOverridePartsItem } from './UpdatePostInputTargetsItemOverridePartsItem';

export interface UpdatePostInput {
  parts: UpdatePostInputPartsItem[];
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  postId: string;
  targets: UpdatePostInputTargetsItem[];
  /** Internal title shown in Peal and on client review links. Never published to a platform. Omit on update to keep the current title; send an empty string to clear it. */
  title?: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

export namespace UpdatePostInput {
  export type Parts = UpdatePostInputParts;
  export namespace Parts {
    export type Item = UpdatePostInputPartsItem;
  }
  export type Targets = UpdatePostInputTargets;
  export namespace Targets {
    export type Item = UpdatePostInputTargetsItem;
    export namespace Item {
      export type OverrideParts = UpdatePostInputTargetsItemOverrideParts;
      export namespace OverrideParts {
        export type Item = UpdatePostInputTargetsItemOverridePartsItem;
      }
    }
  }
}

/**
 * Cast schema for the UpdatePostInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const updatePostInput = core.cast.identity<UpdatePostInput>();

/**
 * Cast schema for mapping API responses to the UpdatePostInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const updatePostInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['parts', 'postId', 'targets', 'title', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : updatePostInputPartsItemResponse.parse(v),
          )
        : (raw['parts'] as any),
      postId: raw['postId'],
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : updatePostInputTargetsItemResponse.parse(v),
          )
        : (raw['targets'] as any),
      title: raw['title'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['parts', 'postId', 'targets', 'workspaceId'],
);

/**
 * Cast schema for mapping the UpdatePostInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const updatePostInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      parts: Array.isArray(raw['parts'])
        ? (raw['parts'] as any[]).map((v: any) =>
            v == null ? v : updatePostInputPartsItemRequest.parse(v),
          )
        : (raw['parts'] as any),
      postId: raw['postId'],
      targets: Array.isArray(raw['targets'])
        ? (raw['targets'] as any[]).map((v: any) =>
            v == null ? v : updatePostInputTargetsItemRequest.parse(v),
          )
        : (raw['targets'] as any),
      title: raw['title'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['parts', 'postId', 'targets', 'workspaceId'],
);

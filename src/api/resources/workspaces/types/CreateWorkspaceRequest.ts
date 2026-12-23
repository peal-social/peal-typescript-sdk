import * as core from '../../../../core';
import { ConsistencyMode, consistencyMode } from '../../../types/ConsistencyMode';
import {
  CreateWorkspaceInput,
  createWorkspaceInput,
  createWorkspaceInputRequest,
  createWorkspaceInputResponse,
} from '../../../types/CreateWorkspaceInput';

/**
 * Create a workspace
 */
export interface CreateWorkspaceRequest {
  /** Makes retries safe. Send the same ID with the same input and Peal applies it once. */
  commandId?: string | null;
  /** `strong` waits until lists include this change. `eventual` returns right away. */
  consistency?: ConsistencyMode | null;
  input: CreateWorkspaceInput;
}

/**
 * Cast schema for the CreateWorkspaceRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createWorkspaceRequest = core.cast.identity<CreateWorkspaceRequest>();

/**
 * Cast schema for mapping API responses to the CreateWorkspaceRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createWorkspaceRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['commandId', 'consistency', 'input']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      commandId: raw['commandId'],
      consistency: raw['consistency'],
      input: raw['input'] == null ? raw['input'] : createWorkspaceInputResponse.parse(raw['input']),
    };
  },
  ['input'],
);

/**
 * Cast schema for mapping the CreateWorkspaceRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createWorkspaceRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      commandId: raw['commandId'],
      consistency: raw['consistency'],
      input: raw['input'] == null ? raw['input'] : createWorkspaceInputRequest.parse(raw['input']),
    };
  },
  ['input'],
);

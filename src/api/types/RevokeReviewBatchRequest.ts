import * as core from '../../core';
import { ConsistencyMode, consistencyMode } from './ConsistencyMode';
import {
  RevokeReviewBatchInput,
  revokeReviewBatchInput,
  revokeReviewBatchInputRequest,
  revokeReviewBatchInputResponse,
} from './RevokeReviewBatchInput';

/**
 * Revoke a client review batch
 */
export interface RevokeReviewBatchRequest {
  /** Optional client-generated idempotency key so retries safely deduplicate. */
  commandId?: string | null;
  /** Read-your-writes consistency mode (`strong` waits for projection catch-up; `eventual` returns immediately). */
  consistency?: ConsistencyMode | null;
  input: RevokeReviewBatchInput;
}

/**
 * Cast schema for the RevokeReviewBatchRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const revokeReviewBatchRequest = core.cast.identity<RevokeReviewBatchRequest>();

/**
 * Cast schema for mapping API responses to the RevokeReviewBatchRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const revokeReviewBatchRequestResponse = core.cast.object(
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
      input:
        raw['input'] == null ? raw['input'] : revokeReviewBatchInputResponse.parse(raw['input']),
    };
  },
  ['input'],
);

/**
 * Cast schema for mapping the RevokeReviewBatchRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const revokeReviewBatchRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      commandId: raw['commandId'],
      consistency: raw['consistency'],
      input:
        raw['input'] == null ? raw['input'] : revokeReviewBatchInputRequest.parse(raw['input']),
    };
  },
  ['input'],
);

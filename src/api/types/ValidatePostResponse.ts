import * as core from '../../core';
import {
  ValidatePostResponseIssuesItem,
  validatePostResponseIssuesItem,
  validatePostResponseIssuesItemRequest,
  validatePostResponseIssuesItemResponse,
} from './ValidatePostResponseIssuesItem';
import {
  ValidatePostResponseWarningsItem,
  validatePostResponseWarningsItem,
  validatePostResponseWarningsItemRequest,
  validatePostResponseWarningsItemResponse,
} from './ValidatePostResponseWarningsItem';
import { ValidatePostResponseIssues } from './ValidatePostResponseIssues';
import { ValidatePostResponseWarnings } from './ValidatePostResponseWarnings';

/**
 * Pre-flight validation report without mutating state or dispatching upstream calls.
 */
export interface ValidatePostResponse {
  issues: ValidatePostResponseIssuesItem[];
  valid: boolean;
  warnings: ValidatePostResponseWarningsItem[];
}

export namespace ValidatePostResponse {
  export type Issues = ValidatePostResponseIssues;
  export namespace Issues {
    export type Item = ValidatePostResponseIssuesItem;
  }
  export type Warnings = ValidatePostResponseWarnings;
  export namespace Warnings {
    export type Item = ValidatePostResponseWarningsItem;
  }
}

/**
 * Cast schema for the ValidatePostResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const validatePostResponse = core.cast.identity<ValidatePostResponse>();

/**
 * Cast schema for mapping API responses to the ValidatePostResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const validatePostResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['issues', 'valid', 'warnings']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      issues: Array.isArray(raw['issues'])
        ? (raw['issues'] as any[]).map((v: any) =>
            v == null ? v : validatePostResponseIssuesItemResponse.parse(v),
          )
        : (raw['issues'] as any),
      valid: raw['valid'],
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : validatePostResponseWarningsItemResponse.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['issues', 'valid', 'warnings'],
);

/**
 * Cast schema for mapping the ValidatePostResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const validatePostResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      issues: Array.isArray(raw['issues'])
        ? (raw['issues'] as any[]).map((v: any) =>
            v == null ? v : validatePostResponseIssuesItemRequest.parse(v),
          )
        : (raw['issues'] as any),
      valid: raw['valid'],
      warnings: Array.isArray(raw['warnings'])
        ? (raw['warnings'] as any[]).map((v: any) =>
            v == null ? v : validatePostResponseWarningsItemRequest.parse(v),
          )
        : (raw['warnings'] as any),
    };
  },
  ['issues', 'valid', 'warnings'],
);

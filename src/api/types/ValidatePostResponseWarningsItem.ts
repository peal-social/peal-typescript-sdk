import * as core from '../../core';
import { SocialPlatform, socialPlatform } from './SocialPlatform';

export interface ValidatePostResponseWarningsItem {
  code: string;
  message: string;
  partIndex: number;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  targetId: string;
}

/**
 * Cast schema for the ValidatePostResponseWarningsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const validatePostResponseWarningsItem =
  core.cast.identity<ValidatePostResponseWarningsItem>();

/**
 * Cast schema for mapping API responses to the ValidatePostResponseWarningsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const validatePostResponseWarningsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'code',
      'message',
      'partIndex',
      'platform',
      'targetId',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      code: raw['code'],
      message: raw['message'],
      partIndex: raw['partIndex'],
      platform: raw['platform'],
      targetId: raw['targetId'],
    };
  },
  ['code', 'message', 'partIndex', 'platform', 'targetId'],
);

/**
 * Cast schema for mapping the ValidatePostResponseWarningsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const validatePostResponseWarningsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      code: raw['code'],
      message: raw['message'],
      partIndex: raw['partIndex'],
      platform: raw['platform'],
      targetId: raw['targetId'],
    };
  },
  ['code', 'message', 'partIndex', 'platform', 'targetId'],
);

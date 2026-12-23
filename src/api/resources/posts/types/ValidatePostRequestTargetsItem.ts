import * as core from '../../../../core';
import {
  TargetOptions,
  targetOptions,
  targetOptionsRequest,
  targetOptionsResponse,
} from '../../../types/TargetOptions';
import { SocialPlatform, socialPlatform } from '../../../types/SocialPlatform';

export interface ValidatePostRequestTargetsItem {
  /** Platform-specific publishing options for any of Peal's 8 social platforms. */
  options?: TargetOptions;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  targetId: string;
}

/**
 * Cast schema for the ValidatePostRequestTargetsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const validatePostRequestTargetsItem = core.cast.identity<ValidatePostRequestTargetsItem>();

/**
 * Cast schema for mapping API responses to the ValidatePostRequestTargetsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const validatePostRequestTargetsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['options', 'platform', 'targetId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      options: raw['options'],
      platform: raw['platform'],
      targetId: raw['targetId'],
    };
  },
  ['platform', 'targetId'],
);

/**
 * Cast schema for mapping the ValidatePostRequestTargetsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const validatePostRequestTargetsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { options: raw['options'], platform: raw['platform'], targetId: raw['targetId'] };
  },
  ['platform', 'targetId'],
);

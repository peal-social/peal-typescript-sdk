import * as core from '../../core';
import { ForbiddenEncodedTag, forbiddenEncodedTag } from './ForbiddenEncodedTag';

export const forbiddenEncoded = core.cast.identity<ForbiddenEncoded>();

export interface ForbiddenEncoded {
  _tag: ForbiddenEncodedTag;
  reason: string;
}

export const forbiddenEncodedResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['_tag', 'reason']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, _tag: raw['_tag'], reason: raw['reason'] };
  },
  ['_tag', 'reason'],
);

export const forbiddenEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { _tag: raw['_tag'], reason: raw['reason'] };
  },
  ['_tag', 'reason'],
);

export namespace ForbiddenEncoded {
  export type _Tag = ForbiddenEncodedTag;
  export const _Tag = ForbiddenEncodedTag;
}

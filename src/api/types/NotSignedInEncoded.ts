import * as core from '../../core';
import { NotSignedInEncodedTag, notSignedInEncodedTag } from './NotSignedInEncodedTag';

export const notSignedInEncoded = core.cast.identity<NotSignedInEncoded>();

export interface NotSignedInEncoded {
  _tag: NotSignedInEncodedTag;
}

export const notSignedInEncodedResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['_tag']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, _tag: raw['_tag'] };
  },
  ['_tag'],
);

export const notSignedInEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { _tag: raw['_tag'] };
  },
  ['_tag'],
);

export namespace NotSignedInEncoded {
  export type _Tag = NotSignedInEncodedTag;
  export const _Tag = NotSignedInEncodedTag;
}

import * as core from '../../core';
import {
  ConsistencyTimeoutEncodedTag,
  consistencyTimeoutEncodedTag,
} from './ConsistencyTimeoutEncodedTag';

export const consistencyTimeoutEncoded = core.cast.identity<ConsistencyTimeoutEncoded>();

export interface ConsistencyTimeoutEncoded {
  _tag: ConsistencyTimeoutEncodedTag;
  view: string;
  key: string;
  stream: string;
  version: number;
}

export const consistencyTimeoutEncodedResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['_tag', 'view', 'key', 'stream', 'version']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      _tag: raw['_tag'],
      view: raw['view'],
      key: raw['key'],
      stream: raw['stream'],
      version: raw['version'],
    };
  },
  ['_tag', 'view', 'key', 'stream', 'version'],
);

export const consistencyTimeoutEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      _tag: raw['_tag'],
      view: raw['view'],
      key: raw['key'],
      stream: raw['stream'],
      version: raw['version'],
    };
  },
  ['_tag', 'view', 'key', 'stream', 'version'],
);

export namespace ConsistencyTimeoutEncoded {
  export type _Tag = ConsistencyTimeoutEncodedTag;
  export const _Tag = ConsistencyTimeoutEncodedTag;
}

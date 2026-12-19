import * as core from '../../core';

export const humanSessionRequiredEncoded = core.cast.identity<HumanSessionRequiredEncoded>();

export interface HumanSessionRequiredEncoded {
  action: string;
}

export const humanSessionRequiredEncodedResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['action']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, action: raw['action'] };
  },
  ['action'],
);

export const humanSessionRequiredEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { action: raw['action'] };
  },
  ['action'],
);

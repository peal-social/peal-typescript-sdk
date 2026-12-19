import * as core from '../../core';

export const commandIdReusedEncoded = core.cast.identity<CommandIdReusedEncoded>();

export interface CommandIdReusedEncoded {
  commandId: string;
}

export const commandIdReusedEncodedResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['commandId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, commandId: raw['commandId'] };
  },
  ['commandId'],
);

export const commandIdReusedEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { commandId: raw['commandId'] };
  },
  ['commandId'],
);

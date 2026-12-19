import * as core from '../../core';

export const billingNotActiveEncoded = core.cast.identity<BillingNotActiveEncoded>();

export interface BillingNotActiveEncoded {}

export const billingNotActiveEncodedResponse = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  const __declaredKeys = new Set<string>([]);
  const __extras: { [key: string]: unknown } = {};
  for (const __key of globalThis.Object.keys(raw as object)) {
    if (!__declaredKeys.has(__key)) {
      __extras[__key] = (raw as { [key: string]: unknown })[__key];
    }
  }
  return { ...__extras };
}, []);

export const billingNotActiveEncodedRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {};
}, []);

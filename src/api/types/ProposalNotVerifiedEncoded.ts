import * as core from '../../core';

export const proposalNotVerifiedEncoded = core.cast.identity<ProposalNotVerifiedEncoded>();

export interface ProposalNotVerifiedEncoded {}

export const proposalNotVerifiedEncodedResponse = core.cast.object((raw: any): any => {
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

export const proposalNotVerifiedEncodedRequest = core.cast.object((raw: any): any => {
  if (raw === null || raw === undefined) {
    return raw;
  }
  return {};
}, []);

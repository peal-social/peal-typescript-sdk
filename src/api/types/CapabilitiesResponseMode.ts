import * as core from '../../core';

export const CapabilitiesResponseMode = {
  Cloud: 'cloud',
  SelfHosted: 'self_hosted',
} as const;

export type CapabilitiesResponseMode =
  (typeof CapabilitiesResponseMode)[keyof typeof CapabilitiesResponseMode];

export const capabilitiesResponseMode = core.cast.identity<CapabilitiesResponseMode>();

import * as core from '../../core';

export const PlatformCapabilityState = {
  GaCloud: 'ga_cloud',
  BetaTesters: 'beta_testers',
  ByoOnly: 'byo_only',
  Disabled: 'disabled',
} as const;

export type PlatformCapabilityState =
  (typeof PlatformCapabilityState)[keyof typeof PlatformCapabilityState];

export const platformCapabilityState = core.cast.identity<PlatformCapabilityState>();

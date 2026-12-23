import * as core from '../../core';

export const SocialLoginKind = {
  InstagramLogin: 'instagramLogin',
  FacebookLogin: 'facebookLogin',
  UnifiedLogin: 'unifiedLogin',
  LinkedinProfile: 'linkedinProfile',
  LinkedinPage: 'linkedinPage',
} as const;

export type SocialLoginKind = (typeof SocialLoginKind)[keyof typeof SocialLoginKind];

export const socialLoginKind = core.cast.identity<SocialLoginKind>();

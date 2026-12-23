import * as core from '../../core';

export const LinkedInVisibility = {
  Public: 'public',
  Connections: 'connections',
  LoggedIn: 'loggedIn',
} as const;

export type LinkedInVisibility = (typeof LinkedInVisibility)[keyof typeof LinkedInVisibility];

export const linkedInVisibility = core.cast.identity<LinkedInVisibility>();

import * as core from '../../core';
import {
  LinkedInOptions,
  linkedInOptions,
  linkedInOptionsRequest,
  linkedInOptionsResponse,
} from './LinkedInOptions';
import { XOptions, xOptions, xOptionsRequest, xOptionsResponse } from './XOptions';
import {
  InstagramOptions,
  instagramOptions,
  instagramOptionsRequest,
  instagramOptionsResponse,
} from './InstagramOptions';
import {
  FacebookOptions,
  facebookOptions,
  facebookOptionsRequest,
  facebookOptionsResponse,
} from './FacebookOptions';
import {
  TikTokOptions,
  tikTokOptions,
  tikTokOptionsRequest,
  tikTokOptionsResponse,
} from './TikTokOptions';
import {
  YouTubeOptions,
  youTubeOptions,
  youTubeOptionsRequest,
  youTubeOptionsResponse,
} from './YouTubeOptions';
import {
  ThreadsOptions,
  threadsOptions,
  threadsOptionsRequest,
  threadsOptionsResponse,
} from './ThreadsOptions';
import {
  BlueskyOptions,
  blueskyOptions,
  blueskyOptionsRequest,
  blueskyOptionsResponse,
} from './BlueskyOptions';

/**
 * Cast schema for the TargetOptions model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const targetOptions = core.cast.identity<TargetOptions>();

/**
 * Platform-specific publishing options for any of Peal's 8 V1 social platforms.
 */
export type TargetOptions =
  | LinkedInOptions
  | XOptions
  | InstagramOptions
  | FacebookOptions
  | TikTokOptions
  | YouTubeOptions
  | ThreadsOptions
  | BlueskyOptions;

export const targetOptionsResponse = core.cast.identity<TargetOptions>();

export const targetOptionsRequest = core.cast.identity<TargetOptions>();

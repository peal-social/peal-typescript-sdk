import * as core from '../../../../core';
import {
  CreateConnectSessionRequestCredentialsMode,
  createConnectSessionRequestCredentialsMode,
} from './CreateConnectSessionRequestCredentialsMode';
import { SocialPlatform, socialPlatform } from '../../../types/SocialPlatform';

/**
 * Request payload to mint a short-lived social `/connect/:token` OAuth session.
 */
export interface CreateConnectSessionRequest {
  credentialsMode?: CreateConnectSessionRequestCredentialsMode;
  headless?: boolean;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  profileId: string;
  redirectUrl: string;
  scopes?: string[];
  ttlSeconds?: number;
}

export namespace CreateConnectSessionRequest {
  export type CredentialsMode = CreateConnectSessionRequestCredentialsMode;
  export const CredentialsMode = CreateConnectSessionRequestCredentialsMode;
}

/**
 * Cast schema for the CreateConnectSessionRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const createConnectSessionRequest = core.cast.identity<CreateConnectSessionRequest>();

/**
 * Cast schema for mapping API responses to the CreateConnectSessionRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const createConnectSessionRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'credentialsMode',
      'headless',
      'platform',
      'profileId',
      'redirectUrl',
      'scopes',
      'ttlSeconds',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      credentialsMode: raw['credentialsMode'],
      headless: raw['headless'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      redirectUrl: raw['redirectUrl'],
      scopes: raw['scopes'],
      ttlSeconds: raw['ttlSeconds'],
    };
  },
  ['platform', 'profileId', 'redirectUrl'],
);

/**
 * Cast schema for mapping the CreateConnectSessionRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const createConnectSessionRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      credentialsMode: raw['credentialsMode'],
      headless: raw['headless'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      redirectUrl: raw['redirectUrl'],
      scopes: raw['scopes'],
      ttlSeconds: raw['ttlSeconds'],
    };
  },
  ['platform', 'profileId', 'redirectUrl'],
);

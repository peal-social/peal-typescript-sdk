import * as core from '../../core';
import {
  ConnectSessionCandidatesItem,
  connectSessionCandidatesItem,
  connectSessionCandidatesItemRequest,
  connectSessionCandidatesItemResponse,
} from './ConnectSessionCandidatesItem';
import { CredentialsMode, credentialsMode } from './CredentialsMode';
import { SocialPlatform, socialPlatform } from './SocialPlatform';
import { ConnectSessionStatus, connectSessionStatus } from './ConnectSessionStatus';
import { ConnectSessionCandidates } from './ConnectSessionCandidates';

/**
 * Short-lived white-label `/connect/:token` social OAuth session.
 */
export interface ConnectSession {
  candidates: ConnectSessionCandidatesItem[];
  connectUrl: string;
  createdAt: string;
  /** Credential provisioning mode: managed OAuth app, bring-your-own OAuth credentials, or Bluesky app password. */
  credentialsMode: CredentialsMode;
  expiresAt: string;
  headless: boolean;
  id: string;
  /** One of the 8 social publishing networks natively supported by Peal. */
  platform: SocialPlatform;
  profileId: string;
  redirectUrl: string;
  scopes: string[];
  selectedAccountIds: string[];
  status: ConnectSessionStatus;
  updatedAt: string;
}

export namespace ConnectSession {
  export type Candidates = ConnectSessionCandidates;
  export namespace Candidates {
    export type Item = ConnectSessionCandidatesItem;
  }
  export type Status = ConnectSessionStatus;
  export const Status = ConnectSessionStatus;
}

/**
 * Cast schema for the ConnectSession model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const connectSession = core.cast.identity<ConnectSession>();

/**
 * Cast schema for mapping API responses to the ConnectSession application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const connectSessionResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'candidates',
      'connectUrl',
      'createdAt',
      'credentialsMode',
      'expiresAt',
      'headless',
      'id',
      'platform',
      'profileId',
      'redirectUrl',
      'scopes',
      'selectedAccountIds',
      'status',
      'updatedAt',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      candidates: Array.isArray(raw['candidates'])
        ? (raw['candidates'] as any[]).map((v: any) =>
            v == null ? v : connectSessionCandidatesItemResponse.parse(v),
          )
        : (raw['candidates'] as any),
      connectUrl: raw['connectUrl'],
      createdAt: raw['createdAt'],
      credentialsMode: raw['credentialsMode'],
      expiresAt: raw['expiresAt'],
      headless: raw['headless'],
      id: raw['id'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      redirectUrl: raw['redirectUrl'],
      scopes: raw['scopes'],
      selectedAccountIds: raw['selectedAccountIds'],
      status: raw['status'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'candidates',
    'connectUrl',
    'createdAt',
    'credentialsMode',
    'expiresAt',
    'headless',
    'id',
    'platform',
    'profileId',
    'redirectUrl',
    'scopes',
    'selectedAccountIds',
    'status',
    'updatedAt',
  ],
);

/**
 * Cast schema for mapping the ConnectSession application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const connectSessionRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      candidates: Array.isArray(raw['candidates'])
        ? (raw['candidates'] as any[]).map((v: any) =>
            v == null ? v : connectSessionCandidatesItemRequest.parse(v),
          )
        : (raw['candidates'] as any),
      connectUrl: raw['connectUrl'],
      createdAt: raw['createdAt'],
      credentialsMode: raw['credentialsMode'],
      expiresAt: raw['expiresAt'],
      headless: raw['headless'],
      id: raw['id'],
      platform: raw['platform'],
      profileId: raw['profileId'],
      redirectUrl: raw['redirectUrl'],
      scopes: raw['scopes'],
      selectedAccountIds: raw['selectedAccountIds'],
      status: raw['status'],
      updatedAt: raw['updatedAt'],
    };
  },
  [
    'candidates',
    'connectUrl',
    'createdAt',
    'credentialsMode',
    'expiresAt',
    'headless',
    'id',
    'platform',
    'profileId',
    'redirectUrl',
    'scopes',
    'selectedAccountIds',
    'status',
    'updatedAt',
  ],
);

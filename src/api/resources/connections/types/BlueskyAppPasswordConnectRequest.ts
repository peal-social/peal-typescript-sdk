import * as core from '../../../../core';

/**
 * Request payload to connect a Bluesky account via an App Password.
 */
export interface BlueskyAppPasswordConnectRequest {
  appPassword: string;
  identifier: string;
  profileId?: string;
  serviceUrl?: string;
}

/**
 * Cast schema for the BlueskyAppPasswordConnectRequest model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const blueskyAppPasswordConnectRequest =
  core.cast.identity<BlueskyAppPasswordConnectRequest>();

/**
 * Cast schema for mapping API responses to the BlueskyAppPasswordConnectRequest application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const blueskyAppPasswordConnectRequestResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'appPassword',
      'identifier',
      'profileId',
      'serviceUrl',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      appPassword: raw['appPassword'],
      identifier: raw['identifier'],
      profileId: raw['profileId'],
      serviceUrl: raw['serviceUrl'],
    };
  },
  ['appPassword', 'identifier'],
);

/**
 * Cast schema for mapping the BlueskyAppPasswordConnectRequest application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const blueskyAppPasswordConnectRequestRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      appPassword: raw['appPassword'],
      identifier: raw['identifier'],
      profileId: raw['profileId'],
      serviceUrl: raw['serviceUrl'],
    };
  },
  ['appPassword', 'identifier'],
);

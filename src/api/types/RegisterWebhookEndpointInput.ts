import * as core from '../../core';
import {
  RegisterWebhookEndpointInputEventsItem,
  registerWebhookEndpointInputEventsItem,
} from './RegisterWebhookEndpointInputEventsItem';
import { RegisterWebhookEndpointInputEvents } from './RegisterWebhookEndpointInputEvents';

export interface RegisterWebhookEndpointInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  endpointId: string;
  events: RegisterWebhookEndpointInputEventsItem[];
  secret: string;
  url: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

export namespace RegisterWebhookEndpointInput {
  export type Events = RegisterWebhookEndpointInputEvents;
  export namespace Events {
    export type Item = RegisterWebhookEndpointInputEventsItem;
    export const Item = RegisterWebhookEndpointInputEventsItem;
  }
}

/**
 * Cast schema for the RegisterWebhookEndpointInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const registerWebhookEndpointInput = core.cast.identity<RegisterWebhookEndpointInput>();

/**
 * Cast schema for mapping API responses to the RegisterWebhookEndpointInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const registerWebhookEndpointInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'endpointId',
      'events',
      'secret',
      'url',
      'workspaceId',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      endpointId: raw['endpointId'],
      events: raw['events'],
      secret: raw['secret'],
      url: raw['url'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['endpointId', 'events', 'secret', 'url', 'workspaceId'],
);

/**
 * Cast schema for mapping the RegisterWebhookEndpointInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const registerWebhookEndpointInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      endpointId: raw['endpointId'],
      events: raw['events'],
      secret: raw['secret'],
      url: raw['url'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['endpointId', 'events', 'secret', 'url', 'workspaceId'],
);

import * as core from '../../core';
import {
  ConfigureQueueSlotsInputSlotsItem,
  configureQueueSlotsInputSlotsItem,
  configureQueueSlotsInputSlotsItemRequest,
  configureQueueSlotsInputSlotsItemResponse,
} from './ConfigureQueueSlotsInputSlotsItem';
import { ConfigureQueueSlotsInputSlots } from './ConfigureQueueSlotsInputSlots';
import { ConfigureQueueSlotsInputSlotsItemTime } from './ConfigureQueueSlotsInputSlotsItemTime';

export interface ConfigureQueueSlotsInput {
  slots: ConfigureQueueSlotsInputSlotsItem[];
  timeZone: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

export namespace ConfigureQueueSlotsInput {
  export type Slots = ConfigureQueueSlotsInputSlots;
  export namespace Slots {
    export type Item = ConfigureQueueSlotsInputSlotsItem;
    export namespace Item {
      export interface Time {
        hour: ConfigureQueueSlotsInputSlotsItemTime['hour'];
        minute: ConfigureQueueSlotsInputSlotsItemTime['minute'];
      }
    }
  }
}

/**
 * Cast schema for the ConfigureQueueSlotsInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configureQueueSlotsInput = core.cast.identity<ConfigureQueueSlotsInput>();

/**
 * Cast schema for mapping API responses to the ConfigureQueueSlotsInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configureQueueSlotsInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['slots', 'timeZone', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      slots: Array.isArray(raw['slots'])
        ? (raw['slots'] as any[]).map((v: any) =>
            v == null ? v : configureQueueSlotsInputSlotsItemResponse.parse(v),
          )
        : (raw['slots'] as any),
      timeZone: raw['timeZone'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['slots', 'timeZone', 'workspaceId'],
);

/**
 * Cast schema for mapping the ConfigureQueueSlotsInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configureQueueSlotsInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      slots: Array.isArray(raw['slots'])
        ? (raw['slots'] as any[]).map((v: any) =>
            v == null ? v : configureQueueSlotsInputSlotsItemRequest.parse(v),
          )
        : (raw['slots'] as any),
      timeZone: raw['timeZone'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['slots', 'timeZone', 'workspaceId'],
);

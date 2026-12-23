import * as core from '../../../../core';
import {
  GetSlotsQueuesResponseSlotsItem,
  getSlotsQueuesResponseSlotsItem,
  getSlotsQueuesResponseSlotsItemRequest,
  getSlotsQueuesResponseSlotsItemResponse,
} from './GetSlotsQueuesResponseSlotsItem';
import { GetSlotsQueuesResponseSlots } from '../../../types/GetSlotsQueuesResponseSlots';
import { GetSlotsQueuesResponseSlotsItemTime } from './GetSlotsQueuesResponseSlotsItemTime';

export interface GetSlotsQueuesResponse {
  slots: GetSlotsQueuesResponseSlotsItem[];
  timeZone: string | null;
}

export namespace GetSlotsQueuesResponse {
  export type Slots = GetSlotsQueuesResponseSlots;
  export namespace Slots {
    export type Item = GetSlotsQueuesResponseSlotsItem;
    export namespace Item {
      export interface Time {
        hour: GetSlotsQueuesResponseSlotsItemTime['hour'];
        minute: GetSlotsQueuesResponseSlotsItemTime['minute'];
      }
    }
  }
}

/**
 * Cast schema for the GetSlotsQueuesResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getSlotsQueuesResponse = core.cast.identity<GetSlotsQueuesResponse>();

/**
 * Cast schema for mapping API responses to the GetSlotsQueuesResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getSlotsQueuesResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['slots', 'timeZone']);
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
            v == null ? v : getSlotsQueuesResponseSlotsItemResponse.parse(v),
          )
        : (raw['slots'] as any),
      timeZone: raw['timeZone'],
    };
  },
  ['slots', 'timeZone'],
);

/**
 * Cast schema for mapping the GetSlotsQueuesResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getSlotsQueuesResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      slots: Array.isArray(raw['slots'])
        ? (raw['slots'] as any[]).map((v: any) =>
            v == null ? v : getSlotsQueuesResponseSlotsItemRequest.parse(v),
          )
        : (raw['slots'] as any),
      timeZone: raw['timeZone'],
    };
  },
  ['slots', 'timeZone'],
);

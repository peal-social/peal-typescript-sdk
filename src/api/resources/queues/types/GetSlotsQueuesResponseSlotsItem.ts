import * as core from '../../../../core';
import {
  GetSlotsQueuesResponseSlotsItemTime,
  getSlotsQueuesResponseSlotsItemTime,
  getSlotsQueuesResponseSlotsItemTimeRequest,
  getSlotsQueuesResponseSlotsItemTimeResponse,
} from './GetSlotsQueuesResponseSlotsItemTime';

export interface GetSlotsQueuesResponseSlotsItem {
  dayOfWeek: number;
  time: GetSlotsQueuesResponseSlotsItemTime;
}

export namespace GetSlotsQueuesResponseSlotsItem {
  export interface Time {
    hour: GetSlotsQueuesResponseSlotsItemTime['hour'];
    minute: GetSlotsQueuesResponseSlotsItemTime['minute'];
  }
}

/**
 * Cast schema for the GetSlotsQueuesResponseSlotsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const getSlotsQueuesResponseSlotsItem =
  core.cast.identity<GetSlotsQueuesResponseSlotsItem>();

/**
 * Cast schema for mapping API responses to the GetSlotsQueuesResponseSlotsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const getSlotsQueuesResponseSlotsItemResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['dayOfWeek', 'time']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      dayOfWeek: raw['dayOfWeek'],
      time:
        raw['time'] == null
          ? raw['time']
          : getSlotsQueuesResponseSlotsItemTimeResponse.parse(raw['time']),
    };
  },
  ['dayOfWeek', 'time'],
);

/**
 * Cast schema for mapping the GetSlotsQueuesResponseSlotsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const getSlotsQueuesResponseSlotsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      dayOfWeek: raw['dayOfWeek'],
      time:
        raw['time'] == null
          ? raw['time']
          : getSlotsQueuesResponseSlotsItemTimeRequest.parse(raw['time']),
    };
  },
  ['dayOfWeek', 'time'],
);

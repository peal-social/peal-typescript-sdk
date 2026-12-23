import * as core from '../../core';
import {
  ConfigureQueueSlotsInputSlotsItemTime,
  configureQueueSlotsInputSlotsItemTime,
  configureQueueSlotsInputSlotsItemTimeRequest,
  configureQueueSlotsInputSlotsItemTimeResponse,
} from './ConfigureQueueSlotsInputSlotsItemTime';

export interface ConfigureQueueSlotsInputSlotsItem {
  dayOfWeek: number;
  time: ConfigureQueueSlotsInputSlotsItemTime;
}

export namespace ConfigureQueueSlotsInputSlotsItem {
  export interface Time {
    hour: ConfigureQueueSlotsInputSlotsItemTime['hour'];
    minute: ConfigureQueueSlotsInputSlotsItemTime['minute'];
  }
}

/**
 * Cast schema for the ConfigureQueueSlotsInputSlotsItem model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const configureQueueSlotsInputSlotsItem =
  core.cast.identity<ConfigureQueueSlotsInputSlotsItem>();

/**
 * Cast schema for mapping API responses to the ConfigureQueueSlotsInputSlotsItem application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const configureQueueSlotsInputSlotsItemResponse = core.cast.object(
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
          : configureQueueSlotsInputSlotsItemTimeResponse.parse(raw['time']),
    };
  },
  ['dayOfWeek', 'time'],
);

/**
 * Cast schema for mapping the ConfigureQueueSlotsInputSlotsItem application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const configureQueueSlotsInputSlotsItemRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      dayOfWeek: raw['dayOfWeek'],
      time:
        raw['time'] == null
          ? raw['time']
          : configureQueueSlotsInputSlotsItemTimeRequest.parse(raw['time']),
    };
  },
  ['dayOfWeek', 'time'],
);

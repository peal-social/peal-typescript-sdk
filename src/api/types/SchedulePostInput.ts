import * as core from '../../core';

export interface SchedulePostInput {
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  postId: string;
  scheduledAt: string;
  timeZone: string;
  /** Opaque identifier using only ASCII letters, digits, underscores, and hyphens */
  workspaceId: string;
}

/**
 * Cast schema for the SchedulePostInput model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const schedulePostInput = core.cast.identity<SchedulePostInput>();

/**
 * Cast schema for mapping API responses to the SchedulePostInput application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const schedulePostInputResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['postId', 'scheduledAt', 'timeZone', 'workspaceId']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      postId: raw['postId'],
      scheduledAt: raw['scheduledAt'],
      timeZone: raw['timeZone'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['postId', 'scheduledAt', 'timeZone', 'workspaceId'],
);

/**
 * Cast schema for mapping the SchedulePostInput application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const schedulePostInputRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      postId: raw['postId'],
      scheduledAt: raw['scheduledAt'],
      timeZone: raw['timeZone'],
      workspaceId: raw['workspaceId'],
    };
  },
  ['postId', 'scheduledAt', 'timeZone', 'workspaceId'],
);

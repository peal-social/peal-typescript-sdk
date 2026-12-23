import * as core from '../../core';

export const ConsistencyTimeoutEncodedTag = {
  ConsistencyTimeout: 'ConsistencyTimeout',
} as const;

export type ConsistencyTimeoutEncodedTag =
  (typeof ConsistencyTimeoutEncodedTag)[keyof typeof ConsistencyTimeoutEncodedTag];

export const consistencyTimeoutEncodedTag = core.cast.identity<ConsistencyTimeoutEncodedTag>();

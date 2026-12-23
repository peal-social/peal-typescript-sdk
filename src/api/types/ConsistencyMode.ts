import * as core from '../../core';

export const ConsistencyMode = {
  Strong: 'strong',
  Eventual: 'eventual',
} as const;

export type ConsistencyMode = (typeof ConsistencyMode)[keyof typeof ConsistencyMode];

export const consistencyMode = core.cast.identity<ConsistencyMode>();

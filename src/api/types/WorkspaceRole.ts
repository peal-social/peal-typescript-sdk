import * as core from '../../core';

export const WorkspaceRole = {
  Owner: 'owner',
  Editor: 'editor',
  Approver: 'approver',
} as const;

export type WorkspaceRole = (typeof WorkspaceRole)[keyof typeof WorkspaceRole];

export const workspaceRole = core.cast.identity<WorkspaceRole>();

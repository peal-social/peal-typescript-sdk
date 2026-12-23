import * as core from '../../core';

export const MediaUploadStatusStatus = {
  Ready: 'ready',
  Aborted: 'aborted',
} as const;

export type MediaUploadStatusStatus =
  (typeof MediaUploadStatusStatus)[keyof typeof MediaUploadStatusStatus];

export const mediaUploadStatusStatus = core.cast.identity<MediaUploadStatusStatus>();

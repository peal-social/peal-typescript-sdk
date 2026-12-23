import * as core from '../../core';

export const InitiateMediaUploadResponseUploadMode = {
  SinglePut: 'single_put',
  S3Multipart: 's3_multipart',
} as const;

export type InitiateMediaUploadResponseUploadMode =
  (typeof InitiateMediaUploadResponseUploadMode)[keyof typeof InitiateMediaUploadResponseUploadMode];

export const initiateMediaUploadResponseUploadMode =
  core.cast.identity<InitiateMediaUploadResponseUploadMode>();

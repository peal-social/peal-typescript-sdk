import * as core from '../../core';

export const MediaType = {
  ImageGif: 'image/gif',
  ImageJpeg: 'image/jpeg',
  ImagePng: 'image/png',
  ImageWebp: 'image/webp',
  VideoMp4: 'video/mp4',
  VideoQuicktime: 'video/quicktime',
  ApplicationPdf: 'application/pdf',
} as const;

export type MediaType = (typeof MediaType)[keyof typeof MediaType];

export const mediaType = core.cast.identity<MediaType>();

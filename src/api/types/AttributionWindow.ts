import * as core from '../../core';

export const AttributionWindow = {
  OneDView7DClick: '1d_view_7d_click',
  OneDEngagedView7DClick: '1d_engaged_view_7d_click',
  SevenDClick: '7d_click',
  OneDClick: '1d_click',
  TwentyEightDClick: '28d_click',
  ThirtyDClick: '30d_click',
  DataDriven: 'data_driven',
  Custom: 'custom',
} as const;

export type AttributionWindow = (typeof AttributionWindow)[keyof typeof AttributionWindow];

export const attributionWindow = core.cast.identity<AttributionWindow>();

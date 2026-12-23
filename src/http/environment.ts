export const PealEnvironment = {
  Default: 'https://api.peal.social',
} as const;

export type PealEnvironment = (typeof PealEnvironment)[keyof typeof PealEnvironment];

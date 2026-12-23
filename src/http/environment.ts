export const PealEnvironment = {
  Production: 'https://api.peal.social',
  Local: 'http://127.0.0.1:4000',
} as const;

export type PealEnvironment = (typeof PealEnvironment)[keyof typeof PealEnvironment];

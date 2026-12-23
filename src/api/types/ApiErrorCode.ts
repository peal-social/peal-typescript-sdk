import * as core from '../../core';

export const ApiErrorCode = {
  InvalidRequest: 'INVALID_REQUEST',
  AmbiguousProfile: 'AMBIGUOUS_PROFILE',
  Unauthorized: 'UNAUTHORIZED',
  ForbiddenScope: 'FORBIDDEN_SCOPE',
  HumanSessionRequired: 'HUMAN_SESSION_REQUIRED',
  StepUpAuthRequired: 'STEP_UP_AUTH_REQUIRED',
  FeatureDisabled: 'FEATURE_DISABLED',
  NotFound: 'NOT_FOUND',
  Conflict: 'CONFLICT',
  IdempotencyKeyConflict: 'IDEMPOTENCY_KEY_CONFLICT',
  IdempotencyKeyRequired: 'IDEMPOTENCY_KEY_REQUIRED',
  DriftDetected: 'DRIFT_DETECTED',
  IdorAccountMismatch: 'IDOR_ACCOUNT_MISMATCH',
  TargetAlreadyPublished: 'TARGET_ALREADY_PUBLISHED',
  PreflightValidationFailed: 'PREFLIGHT_VALIDATION_FAILED',
  SpendCeilingExceeded: 'SPEND_CEILING_EXCEEDED',
  BudgetDeltaExceeded: 'BUDGET_DELTA_EXCEEDED',
  RateLimited: 'RATE_LIMITED',
  AdAccountWriteCap: 'AD_ACCOUNT_WRITE_CAP',
  MediaTransferInterrupted: 'MEDIA_TRANSFER_INTERRUPTED',
  UpstreamError: 'UPSTREAM_ERROR',
  UpstreamUnavailable: 'UPSTREAM_UNAVAILABLE',
} as const;

export type ApiErrorCode = (typeof ApiErrorCode)[keyof typeof ApiErrorCode];

export const apiErrorCode = core.cast.identity<ApiErrorCode>();

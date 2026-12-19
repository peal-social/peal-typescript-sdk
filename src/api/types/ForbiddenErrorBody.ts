import * as core from '../../core';
import {
  ForbiddenEncoded as _ForbiddenEncoded,
  forbiddenEncoded,
  forbiddenEncodedRequest,
  forbiddenEncodedResponse,
} from './ForbiddenEncoded';
import {
  HumanSessionRequiredEncoded as _HumanSessionRequiredEncoded,
  humanSessionRequiredEncoded,
  humanSessionRequiredEncodedRequest,
  humanSessionRequiredEncodedResponse,
} from './HumanSessionRequiredEncoded';

/**
 * Cast schema for the ForbiddenErrorBody model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const forbiddenErrorBody = core.cast.identity<ForbiddenErrorBody>();

export type ForbiddenErrorBody =
  | ForbiddenErrorBody.Forbidden
  | ForbiddenErrorBody.HumanSessionRequired;

export namespace ForbiddenErrorBody {
  export interface Forbidden extends _ForbiddenEncoded {
    _tag: 'Forbidden';
  }
  export interface HumanSessionRequired extends _HumanSessionRequiredEncoded {
    _tag: 'HumanSessionRequired';
  }
}

export const forbiddenErrorBodyResponse = core.cast.identity<ForbiddenErrorBody>();

export const forbiddenErrorBodyRequest = core.cast.identity<ForbiddenErrorBody>();

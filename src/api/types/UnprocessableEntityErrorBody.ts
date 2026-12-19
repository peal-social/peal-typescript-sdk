import * as core from '../../core';
import {
  PostNotFoundEncoded as _PostNotFoundEncoded,
  postNotFoundEncoded,
  postNotFoundEncodedRequest,
  postNotFoundEncodedResponse,
} from './PostNotFoundEncoded';
import {
  PostNotEditableEncoded as _PostNotEditableEncoded,
  postNotEditableEncoded,
  postNotEditableEncodedRequest,
  postNotEditableEncodedResponse,
} from './PostNotEditableEncoded';
import {
  EmptyPostPartsEncoded as _EmptyPostPartsEncoded,
  emptyPostPartsEncoded,
  emptyPostPartsEncodedRequest,
  emptyPostPartsEncodedResponse,
} from './EmptyPostPartsEncoded';
import {
  EmptyPostTargetsEncoded as _EmptyPostTargetsEncoded,
  emptyPostTargetsEncoded,
  emptyPostTargetsEncodedRequest,
  emptyPostTargetsEncodedResponse,
} from './EmptyPostTargetsEncoded';
import {
  ConsistencyTimeoutEncoded as _ConsistencyTimeoutEncoded,
  consistencyTimeoutEncoded,
  consistencyTimeoutEncodedRequest,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded as _CommandIdReusedEncoded,
  commandIdReusedEncoded,
  commandIdReusedEncodedRequest,
  commandIdReusedEncodedResponse,
} from './CommandIdReusedEncoded';

/**
 * Cast schema for the UnprocessableEntityErrorBody model — a bare identity (see cast.ts): no
 * rename is ever needed on a union/complex model across the real serde-off roster.
 */
export const unprocessableEntityErrorBody = core.cast.identity<UnprocessableEntityErrorBody>();

export type UnprocessableEntityErrorBody =
  | UnprocessableEntityErrorBody.PostNotFound
  | UnprocessableEntityErrorBody.PostNotEditable
  | UnprocessableEntityErrorBody.EmptyPostParts
  | UnprocessableEntityErrorBody.EmptyPostTargets
  | UnprocessableEntityErrorBody.ConsistencyTimeout
  | UnprocessableEntityErrorBody.CommandIdReused;

export namespace UnprocessableEntityErrorBody {
  export interface PostNotFound extends _PostNotFoundEncoded {
    _tag: 'PostNotFound';
  }
  export interface PostNotEditable extends _PostNotEditableEncoded {
    _tag: 'PostNotEditable';
  }
  export interface EmptyPostParts extends _EmptyPostPartsEncoded {
    _tag: 'EmptyPostParts';
  }
  export interface EmptyPostTargets extends _EmptyPostTargetsEncoded {
    _tag: 'EmptyPostTargets';
  }
  export interface ConsistencyTimeout extends _ConsistencyTimeoutEncoded {
    _tag: 'ConsistencyTimeout';
  }
  export interface CommandIdReused extends _CommandIdReusedEncoded {
    _tag: 'CommandIdReused';
  }
}

export const unprocessableEntityErrorBodyResponse =
  core.cast.identity<UnprocessableEntityErrorBody>();

export const unprocessableEntityErrorBodyRequest =
  core.cast.identity<UnprocessableEntityErrorBody>();

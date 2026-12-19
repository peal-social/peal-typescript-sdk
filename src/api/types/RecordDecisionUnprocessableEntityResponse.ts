import {
  ReviewBatchNotFoundEncoded,
  reviewBatchNotFoundEncodedResponse,
} from './ReviewBatchNotFoundEncoded';
import {
  ReviewBatchClosedEncoded,
  reviewBatchClosedEncodedResponse,
} from './ReviewBatchClosedEncoded';
import {
  ReviewBatchExpiredEncoded,
  reviewBatchExpiredEncodedResponse,
} from './ReviewBatchExpiredEncoded';
import {
  InvalidReviewTokenEncoded,
  invalidReviewTokenEncodedResponse,
} from './InvalidReviewTokenEncoded';
import {
  PostNotInReviewBatchEncoded,
  postNotInReviewBatchEncodedResponse,
} from './PostNotInReviewBatchEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RecordDecisionUnprocessableEntityResponse =
  | ReviewBatchNotFoundEncoded
  | ReviewBatchClosedEncoded
  | ReviewBatchExpiredEncoded
  | InvalidReviewTokenEncoded
  | PostNotInReviewBatchEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

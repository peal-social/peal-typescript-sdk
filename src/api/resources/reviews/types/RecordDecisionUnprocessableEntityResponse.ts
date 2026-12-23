import {
  ReviewBatchNotFoundEncoded,
  reviewBatchNotFoundEncodedResponse,
} from '../../../types/ReviewBatchNotFoundEncoded';
import {
  ReviewBatchClosedEncoded,
  reviewBatchClosedEncodedResponse,
} from '../../../types/ReviewBatchClosedEncoded';
import {
  ReviewBatchExpiredEncoded,
  reviewBatchExpiredEncodedResponse,
} from '../../../types/ReviewBatchExpiredEncoded';
import {
  InvalidReviewTokenEncoded,
  invalidReviewTokenEncodedResponse,
} from '../../../types/InvalidReviewTokenEncoded';
import {
  PostNotInReviewBatchEncoded,
  postNotInReviewBatchEncodedResponse,
} from '../../../types/PostNotInReviewBatchEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RecordDecisionUnprocessableEntityResponse =
  | ReviewBatchNotFoundEncoded
  | ReviewBatchClosedEncoded
  | ReviewBatchExpiredEncoded
  | InvalidReviewTokenEncoded
  | PostNotInReviewBatchEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

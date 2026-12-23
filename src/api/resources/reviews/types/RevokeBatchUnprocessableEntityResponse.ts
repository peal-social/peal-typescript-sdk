import {
  ReviewBatchNotFoundEncoded,
  reviewBatchNotFoundEncodedResponse,
} from '../../../types/ReviewBatchNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RevokeBatchUnprocessableEntityResponse =
  | ReviewBatchNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

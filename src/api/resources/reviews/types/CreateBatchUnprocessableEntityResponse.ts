import {
  ReviewBatchAlreadyExistsEncoded,
  reviewBatchAlreadyExistsEncodedResponse,
} from '../../../types/ReviewBatchAlreadyExistsEncoded';
import {
  ReviewBatchEmptyEncoded,
  reviewBatchEmptyEncodedResponse,
} from '../../../types/ReviewBatchEmptyEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type CreateBatchUnprocessableEntityResponse =
  | ReviewBatchAlreadyExistsEncoded
  | ReviewBatchEmptyEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

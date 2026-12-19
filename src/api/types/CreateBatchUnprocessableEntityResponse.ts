import {
  ReviewBatchAlreadyExistsEncoded,
  reviewBatchAlreadyExistsEncodedResponse,
} from './ReviewBatchAlreadyExistsEncoded';
import {
  ReviewBatchEmptyEncoded,
  reviewBatchEmptyEncodedResponse,
} from './ReviewBatchEmptyEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type CreateBatchUnprocessableEntityResponse =
  | ReviewBatchAlreadyExistsEncoded
  | ReviewBatchEmptyEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

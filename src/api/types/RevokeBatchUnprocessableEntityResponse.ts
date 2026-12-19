import {
  ReviewBatchNotFoundEncoded,
  reviewBatchNotFoundEncodedResponse,
} from './ReviewBatchNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RevokeBatchUnprocessableEntityResponse =
  | ReviewBatchNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

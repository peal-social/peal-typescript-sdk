import { PostNotFoundEncoded, postNotFoundEncodedResponse } from './PostNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type CancelUnprocessableEntityResponse =
  | PostNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

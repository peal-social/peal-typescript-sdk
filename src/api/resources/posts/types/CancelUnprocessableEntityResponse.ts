import {
  PostNotFoundEncoded,
  postNotFoundEncodedResponse,
} from '../../../types/PostNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type CancelUnprocessableEntityResponse =
  | PostNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

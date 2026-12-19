import {
  MediaAlreadyExistsEncoded,
  mediaAlreadyExistsEncodedResponse,
} from './MediaAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type ReserveUploadUnprocessableEntityResponse =
  | MediaAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

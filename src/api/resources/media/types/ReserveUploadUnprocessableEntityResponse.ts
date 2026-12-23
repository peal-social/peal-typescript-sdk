import {
  MediaAlreadyExistsEncoded,
  mediaAlreadyExistsEncodedResponse,
} from '../../../types/MediaAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type ReserveUploadUnprocessableEntityResponse =
  | MediaAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

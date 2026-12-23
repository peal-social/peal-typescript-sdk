import {
  MediaNotFoundEncoded,
  mediaNotFoundEncodedResponse,
} from '../../../types/MediaNotFoundEncoded';
import {
  MediaAlreadyDeletedEncoded,
  mediaAlreadyDeletedEncodedResponse,
} from '../../../types/MediaAlreadyDeletedEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type MarkReadyUnprocessableEntityResponse =
  | MediaNotFoundEncoded
  | MediaAlreadyDeletedEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

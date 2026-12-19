import { MediaNotFoundEncoded, mediaNotFoundEncodedResponse } from './MediaNotFoundEncoded';
import {
  MediaAlreadyDeletedEncoded,
  mediaAlreadyDeletedEncodedResponse,
} from './MediaAlreadyDeletedEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type MarkReadyUnprocessableEntityResponse =
  | MediaNotFoundEncoded
  | MediaAlreadyDeletedEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

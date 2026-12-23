import {
  MediaNotFoundEncoded,
  mediaNotFoundEncodedResponse,
} from '../../../types/MediaNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type DeleteUnprocessableEntityResponse =
  | MediaNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

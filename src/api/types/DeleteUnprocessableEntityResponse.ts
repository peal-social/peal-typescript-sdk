import { MediaNotFoundEncoded, mediaNotFoundEncodedResponse } from './MediaNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type DeleteUnprocessableEntityResponse =
  | MediaNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

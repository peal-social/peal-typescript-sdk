import {
  ConnectionNotFoundEncoded,
  connectionNotFoundEncodedResponse,
} from './ConnectionNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type DisconnectUnprocessableEntityResponse =
  | ConnectionNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

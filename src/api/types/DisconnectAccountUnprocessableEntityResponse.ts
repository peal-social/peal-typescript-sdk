import {
  AdAccountNotFoundEncoded,
  adAccountNotFoundEncodedResponse,
} from './AdAccountNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type DisconnectAccountUnprocessableEntityResponse =
  | AdAccountNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

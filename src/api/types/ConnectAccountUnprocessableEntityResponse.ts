import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type ConnectAccountUnprocessableEntityResponse =
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

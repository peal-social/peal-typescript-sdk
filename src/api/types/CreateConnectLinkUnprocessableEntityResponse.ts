import {
  ConnectLinkAlreadyExistsEncoded,
  connectLinkAlreadyExistsEncodedResponse,
} from './ConnectLinkAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type CreateConnectLinkUnprocessableEntityResponse =
  | ConnectLinkAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

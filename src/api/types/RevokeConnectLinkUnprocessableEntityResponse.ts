import {
  ConnectLinkNotFoundEncoded,
  connectLinkNotFoundEncodedResponse,
} from './ConnectLinkNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RevokeConnectLinkUnprocessableEntityResponse =
  | ConnectLinkNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

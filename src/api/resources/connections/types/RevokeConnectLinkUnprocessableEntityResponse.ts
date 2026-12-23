import {
  ConnectLinkNotFoundEncoded,
  connectLinkNotFoundEncodedResponse,
} from '../../../types/ConnectLinkNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RevokeConnectLinkUnprocessableEntityResponse =
  | ConnectLinkNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

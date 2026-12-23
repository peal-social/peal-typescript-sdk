import {
  ConnectLinkAlreadyExistsEncoded,
  connectLinkAlreadyExistsEncodedResponse,
} from '../../../types/ConnectLinkAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type CreateConnectLinkUnprocessableEntityResponse =
  | ConnectLinkAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

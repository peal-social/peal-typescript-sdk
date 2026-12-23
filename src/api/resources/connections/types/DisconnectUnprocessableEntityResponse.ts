import {
  ConnectionNotFoundEncoded,
  connectionNotFoundEncodedResponse,
} from '../../../types/ConnectionNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type DisconnectUnprocessableEntityResponse =
  | ConnectionNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

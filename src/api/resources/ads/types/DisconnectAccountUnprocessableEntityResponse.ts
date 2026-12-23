import {
  AdAccountNotFoundEncoded,
  adAccountNotFoundEncodedResponse,
} from '../../../types/AdAccountNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type DisconnectAccountUnprocessableEntityResponse =
  | AdAccountNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type ConfigureSlotsUnprocessableEntityResponse =
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

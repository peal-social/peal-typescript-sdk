import {
  AdAccountNotFoundEncoded,
  adAccountNotFoundEncodedResponse,
} from './AdAccountNotFoundEncoded';
import {
  AdAccountDisconnectedErrorEncoded,
  adAccountDisconnectedErrorEncodedResponse,
} from './AdAccountDisconnectedErrorEncoded';
import {
  InvalidSpendCeilingEncoded,
  invalidSpendCeilingEncodedResponse,
} from './InvalidSpendCeilingEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type ConfigureWritesUnprocessableEntityResponse =
  | AdAccountNotFoundEncoded
  | AdAccountDisconnectedErrorEncoded
  | InvalidSpendCeilingEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

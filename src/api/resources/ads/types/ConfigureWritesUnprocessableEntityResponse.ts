import {
  AdAccountNotFoundEncoded,
  adAccountNotFoundEncodedResponse,
} from '../../../types/AdAccountNotFoundEncoded';
import {
  AdAccountDisconnectedErrorEncoded,
  adAccountDisconnectedErrorEncodedResponse,
} from '../../../types/AdAccountDisconnectedErrorEncoded';
import {
  AdAccountCurrencyUnknownEncoded,
  adAccountCurrencyUnknownEncodedResponse,
} from '../../../types/AdAccountCurrencyUnknownEncoded';
import {
  InvalidSpendCeilingEncoded,
  invalidSpendCeilingEncodedResponse,
} from '../../../types/InvalidSpendCeilingEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type ConfigureWritesUnprocessableEntityResponse =
  | AdAccountNotFoundEncoded
  | AdAccountDisconnectedErrorEncoded
  | AdAccountCurrencyUnknownEncoded
  | InvalidSpendCeilingEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

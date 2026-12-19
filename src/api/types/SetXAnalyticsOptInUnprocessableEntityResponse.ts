import {
  ConnectionNotFoundEncoded,
  connectionNotFoundEncodedResponse,
} from './ConnectionNotFoundEncoded';
import {
  ConnectionDisconnectedEncoded,
  connectionDisconnectedEncodedResponse,
} from './ConnectionDisconnectedEncoded';
import { XPlatformOnlyEncoded, xPlatformOnlyEncodedResponse } from './XPlatformOnlyEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type SetXAnalyticsOptInUnprocessableEntityResponse =
  | ConnectionNotFoundEncoded
  | ConnectionDisconnectedEncoded
  | XPlatformOnlyEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

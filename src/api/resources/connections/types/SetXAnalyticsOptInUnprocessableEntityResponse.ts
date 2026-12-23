import {
  ConnectionNotFoundEncoded,
  connectionNotFoundEncodedResponse,
} from '../../../types/ConnectionNotFoundEncoded';
import {
  ConnectionDisconnectedEncoded,
  connectionDisconnectedEncodedResponse,
} from '../../../types/ConnectionDisconnectedEncoded';
import {
  XPlatformOnlyEncoded,
  xPlatformOnlyEncodedResponse,
} from '../../../types/XPlatformOnlyEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type SetXAnalyticsOptInUnprocessableEntityResponse =
  | ConnectionNotFoundEncoded
  | ConnectionDisconnectedEncoded
  | XPlatformOnlyEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

import {
  WebhookNotFoundEncoded,
  webhookNotFoundEncodedResponse,
} from '../../../types/WebhookNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RevokeUnprocessableEntityResponse =
  | WebhookNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

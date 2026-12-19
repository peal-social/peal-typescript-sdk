import { WebhookNotFoundEncoded, webhookNotFoundEncodedResponse } from './WebhookNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RevokeUnprocessableEntityResponse =
  | WebhookNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

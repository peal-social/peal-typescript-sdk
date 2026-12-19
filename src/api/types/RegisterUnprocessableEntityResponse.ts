import {
  WebhookAlreadyExistsEncoded,
  webhookAlreadyExistsEncodedResponse,
} from './WebhookAlreadyExistsEncoded';
import {
  EmptyWebhookEventsEncoded,
  emptyWebhookEventsEncodedResponse,
} from './EmptyWebhookEventsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RegisterUnprocessableEntityResponse =
  | WebhookAlreadyExistsEncoded
  | EmptyWebhookEventsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

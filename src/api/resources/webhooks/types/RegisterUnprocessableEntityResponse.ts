import {
  WebhookAlreadyExistsEncoded,
  webhookAlreadyExistsEncodedResponse,
} from '../../../types/WebhookAlreadyExistsEncoded';
import {
  EmptyWebhookEventsEncoded,
  emptyWebhookEventsEncodedResponse,
} from '../../../types/EmptyWebhookEventsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RegisterUnprocessableEntityResponse =
  | WebhookAlreadyExistsEncoded
  | EmptyWebhookEventsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

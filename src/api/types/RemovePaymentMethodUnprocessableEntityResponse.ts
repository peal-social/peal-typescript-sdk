import {
  BillingNotActiveEncoded,
  billingNotActiveEncodedResponse,
} from './BillingNotActiveEncoded';
import {
  ActiveSubscriptionBlocksCardRemovalEncoded,
  activeSubscriptionBlocksCardRemovalEncodedResponse,
} from './ActiveSubscriptionBlocksCardRemovalEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RemovePaymentMethodUnprocessableEntityResponse =
  | BillingNotActiveEncoded
  | ActiveSubscriptionBlocksCardRemovalEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

import {
  BillingNotActiveEncoded,
  billingNotActiveEncodedResponse,
} from '../../../types/BillingNotActiveEncoded';
import {
  ActiveSubscriptionBlocksCardRemovalEncoded,
  activeSubscriptionBlocksCardRemovalEncodedResponse,
} from '../../../types/ActiveSubscriptionBlocksCardRemovalEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RemovePaymentMethodUnprocessableEntityResponse =
  | BillingNotActiveEncoded
  | ActiveSubscriptionBlocksCardRemovalEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

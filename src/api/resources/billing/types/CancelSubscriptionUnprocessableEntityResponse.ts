import {
  BillingNotActiveEncoded,
  billingNotActiveEncodedResponse,
} from '../../../types/BillingNotActiveEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type CancelSubscriptionUnprocessableEntityResponse =
  | BillingNotActiveEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

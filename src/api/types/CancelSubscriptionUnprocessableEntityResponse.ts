import {
  BillingNotActiveEncoded,
  billingNotActiveEncodedResponse,
} from './BillingNotActiveEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type CancelSubscriptionUnprocessableEntityResponse =
  | BillingNotActiveEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

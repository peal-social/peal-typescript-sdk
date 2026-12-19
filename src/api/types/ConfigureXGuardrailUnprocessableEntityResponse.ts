import {
  BillingNotActiveEncoded,
  billingNotActiveEncodedResponse,
} from './BillingNotActiveEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type ConfigureXGuardrailUnprocessableEntityResponse =
  | BillingNotActiveEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

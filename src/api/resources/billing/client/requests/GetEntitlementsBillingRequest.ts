export interface GetEntitlementsBillingRequest {
  /** Your workspace's ID, such as `ws_northstar`. */
  key: string;
  /** The `stream` from a write's receipt. Send it with `version` to be sure the result includes that write. */
  stream?: string;
  /** The `version` from a write's receipt. */
  version?: number;
  /** The `sig` from a write's receipt, if it has one. */
  sig?: string;
}

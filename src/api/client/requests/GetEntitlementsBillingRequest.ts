export interface GetEntitlementsBillingRequest {
  /** Workspace ID (for example, `ws_northstar`). */
  key: string;
  /** Optional stream identifier returned by a prior command receipt for read-your-writes consistency. */
  stream?: string;
  /** Optional monotonic stream version returned by a prior command receipt for read-your-writes consistency. */
  version?: number;
  /** Optional signed consistency token returned by a prior command receipt. */
  sig?: string;
}

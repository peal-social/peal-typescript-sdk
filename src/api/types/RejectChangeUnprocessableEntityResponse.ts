import {
  ProposalNotFoundEncoded,
  proposalNotFoundEncodedResponse,
} from './ProposalNotFoundEncoded';
import {
  ProposalNotPendingEncoded,
  proposalNotPendingEncodedResponse,
} from './ProposalNotPendingEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RejectChangeUnprocessableEntityResponse =
  | ProposalNotFoundEncoded
  | ProposalNotPendingEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

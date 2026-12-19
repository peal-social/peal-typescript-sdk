import {
  AdAccountNotFoundEncoded,
  adAccountNotFoundEncodedResponse,
} from './AdAccountNotFoundEncoded';
import {
  ProposalNotFoundEncoded,
  proposalNotFoundEncodedResponse,
} from './ProposalNotFoundEncoded';
import {
  ProposalNotPendingEncoded,
  proposalNotPendingEncodedResponse,
} from './ProposalNotPendingEncoded';
import {
  AdAccountNotApprovedForWritesEncoded,
  adAccountNotApprovedForWritesEncodedResponse,
} from './AdAccountNotApprovedForWritesEncoded';
import {
  AdSpendCeilingExceededEncoded,
  adSpendCeilingExceededEncodedResponse,
} from './AdSpendCeilingExceededEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type ApproveChangeUnprocessableEntityResponse =
  | AdAccountNotFoundEncoded
  | ProposalNotFoundEncoded
  | ProposalNotPendingEncoded
  | AdAccountNotApprovedForWritesEncoded
  | AdSpendCeilingExceededEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

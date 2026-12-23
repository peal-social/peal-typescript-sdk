import {
  ProposalNotFoundEncoded,
  proposalNotFoundEncodedResponse,
} from '../../../types/ProposalNotFoundEncoded';
import {
  ProposalNotPendingEncoded,
  proposalNotPendingEncodedResponse,
} from '../../../types/ProposalNotPendingEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RejectChangeUnprocessableEntityResponse =
  | ProposalNotFoundEncoded
  | ProposalNotPendingEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

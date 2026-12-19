import {
  ProposalNotFoundEncoded,
  proposalNotFoundEncodedResponse,
} from './ProposalNotFoundEncoded';
import {
  ProposalNotVerifiedEncoded,
  proposalNotVerifiedEncodedResponse,
} from './ProposalNotVerifiedEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RollbackChangeUnprocessableEntityResponse =
  | ProposalNotFoundEncoded
  | ProposalNotVerifiedEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

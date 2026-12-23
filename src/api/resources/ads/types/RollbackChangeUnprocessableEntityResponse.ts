import {
  ProposalNotFoundEncoded,
  proposalNotFoundEncodedResponse,
} from '../../../types/ProposalNotFoundEncoded';
import {
  ProposalNotVerifiedEncoded,
  proposalNotVerifiedEncodedResponse,
} from '../../../types/ProposalNotVerifiedEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RollbackChangeUnprocessableEntityResponse =
  | ProposalNotFoundEncoded
  | ProposalNotVerifiedEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

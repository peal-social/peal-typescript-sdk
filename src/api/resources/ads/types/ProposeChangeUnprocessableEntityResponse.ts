import {
  ProposalAlreadyExistsEncoded,
  proposalAlreadyExistsEncodedResponse,
} from '../../../types/ProposalAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type ProposeChangeUnprocessableEntityResponse =
  | ProposalAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

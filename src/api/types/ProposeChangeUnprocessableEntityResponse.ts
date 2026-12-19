import {
  ProposalAlreadyExistsEncoded,
  proposalAlreadyExistsEncodedResponse,
} from './ProposalAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type ProposeChangeUnprocessableEntityResponse =
  | ProposalAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

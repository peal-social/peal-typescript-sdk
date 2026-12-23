import {
  AdAccountNotFoundEncoded,
  adAccountNotFoundEncodedResponse,
} from '../../../types/AdAccountNotFoundEncoded';
import {
  ProposalNotFoundEncoded,
  proposalNotFoundEncodedResponse,
} from '../../../types/ProposalNotFoundEncoded';
import {
  ProposalNotPendingEncoded,
  proposalNotPendingEncodedResponse,
} from '../../../types/ProposalNotPendingEncoded';
import {
  AdAccountNotApprovedForWritesEncoded,
  adAccountNotApprovedForWritesEncodedResponse,
} from '../../../types/AdAccountNotApprovedForWritesEncoded';
import {
  AdAccountCurrencyUnknownEncoded,
  adAccountCurrencyUnknownEncodedResponse,
} from '../../../types/AdAccountCurrencyUnknownEncoded';
import {
  AdSpendCeilingExceededEncoded,
  adSpendCeilingExceededEncodedResponse,
} from '../../../types/AdSpendCeilingExceededEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type ApproveChangeUnprocessableEntityResponse =
  | AdAccountNotFoundEncoded
  | ProposalNotFoundEncoded
  | ProposalNotPendingEncoded
  | AdAccountNotApprovedForWritesEncoded
  | AdAccountCurrencyUnknownEncoded
  | AdSpendCeilingExceededEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

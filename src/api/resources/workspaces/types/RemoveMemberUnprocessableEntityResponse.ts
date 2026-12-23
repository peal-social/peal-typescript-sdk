import {
  WorkspaceNotActiveEncoded,
  workspaceNotActiveEncodedResponse,
} from '../../../types/WorkspaceNotActiveEncoded';
import {
  MemberNotFoundEncoded,
  memberNotFoundEncodedResponse,
} from '../../../types/MemberNotFoundEncoded';
import {
  LastOwnerRequiredEncoded,
  lastOwnerRequiredEncodedResponse,
} from '../../../types/LastOwnerRequiredEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RemoveMemberUnprocessableEntityResponse =
  | WorkspaceNotActiveEncoded
  | MemberNotFoundEncoded
  | LastOwnerRequiredEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

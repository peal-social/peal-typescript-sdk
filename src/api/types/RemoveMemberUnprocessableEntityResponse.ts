import {
  WorkspaceNotActiveEncoded,
  workspaceNotActiveEncodedResponse,
} from './WorkspaceNotActiveEncoded';
import { MemberNotFoundEncoded, memberNotFoundEncodedResponse } from './MemberNotFoundEncoded';
import {
  LastOwnerRequiredEncoded,
  lastOwnerRequiredEncodedResponse,
} from './LastOwnerRequiredEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RemoveMemberUnprocessableEntityResponse =
  | WorkspaceNotActiveEncoded
  | MemberNotFoundEncoded
  | LastOwnerRequiredEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

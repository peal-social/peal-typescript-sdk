import {
  WorkspaceNotActiveEncoded,
  workspaceNotActiveEncodedResponse,
} from './WorkspaceNotActiveEncoded';
import {
  InvitationNotFoundEncoded,
  invitationNotFoundEncodedResponse,
} from './InvitationNotFoundEncoded';
import {
  MemberAlreadyExistsEncoded,
  memberAlreadyExistsEncodedResponse,
} from './MemberAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type AcceptInvitationUnprocessableEntityResponse =
  | WorkspaceNotActiveEncoded
  | InvitationNotFoundEncoded
  | MemberAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

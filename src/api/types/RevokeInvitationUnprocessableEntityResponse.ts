import {
  WorkspaceNotActiveEncoded,
  workspaceNotActiveEncodedResponse,
} from './WorkspaceNotActiveEncoded';
import {
  InvitationNotFoundEncoded,
  invitationNotFoundEncodedResponse,
} from './InvitationNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RevokeInvitationUnprocessableEntityResponse =
  | WorkspaceNotActiveEncoded
  | InvitationNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

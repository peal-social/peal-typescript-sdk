import {
  WorkspaceNotActiveEncoded,
  workspaceNotActiveEncodedResponse,
} from '../../../types/WorkspaceNotActiveEncoded';
import {
  InvitationNotFoundEncoded,
  invitationNotFoundEncodedResponse,
} from '../../../types/InvitationNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RevokeInvitationUnprocessableEntityResponse =
  | WorkspaceNotActiveEncoded
  | InvitationNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

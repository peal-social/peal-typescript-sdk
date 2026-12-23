import {
  WorkspaceNotActiveEncoded,
  workspaceNotActiveEncodedResponse,
} from '../../../types/WorkspaceNotActiveEncoded';
import {
  InvitationNotFoundEncoded,
  invitationNotFoundEncodedResponse,
} from '../../../types/InvitationNotFoundEncoded';
import {
  MemberAlreadyExistsEncoded,
  memberAlreadyExistsEncodedResponse,
} from '../../../types/MemberAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type AcceptInvitationUnprocessableEntityResponse =
  | WorkspaceNotActiveEncoded
  | InvitationNotFoundEncoded
  | MemberAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

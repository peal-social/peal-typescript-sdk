import {
  WorkspaceNotActiveEncoded,
  workspaceNotActiveEncodedResponse,
} from '../../../types/WorkspaceNotActiveEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type InviteMemberUnprocessableEntityResponse =
  | WorkspaceNotActiveEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

import {
  WorkspaceNotActiveEncoded,
  workspaceNotActiveEncodedResponse,
} from './WorkspaceNotActiveEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RenameUnprocessableEntityResponse =
  | WorkspaceNotActiveEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

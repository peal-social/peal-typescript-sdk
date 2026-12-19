import {
  WorkspaceAlreadyExistsEncoded,
  workspaceAlreadyExistsEncodedResponse,
} from './WorkspaceAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type CreateUnprocessableEntityResponse1 =
  | WorkspaceAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

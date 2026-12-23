import {
  WorkspaceAlreadyExistsEncoded,
  workspaceAlreadyExistsEncodedResponse,
} from '../../../types/WorkspaceAlreadyExistsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type CreateUnprocessableEntityResponse =
  | WorkspaceAlreadyExistsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

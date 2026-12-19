import { ForbiddenEncoded, forbiddenEncodedResponse } from './ForbiddenEncoded';
import {
  HumanSessionRequiredEncoded,
  humanSessionRequiredEncodedResponse,
} from './HumanSessionRequiredEncoded';

export type RevokeInvitationForbiddenResponse = ForbiddenEncoded | HumanSessionRequiredEncoded;

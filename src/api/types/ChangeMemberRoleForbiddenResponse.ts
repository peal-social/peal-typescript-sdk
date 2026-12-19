import { ForbiddenEncoded, forbiddenEncodedResponse } from './ForbiddenEncoded';
import {
  HumanSessionRequiredEncoded,
  humanSessionRequiredEncodedResponse,
} from './HumanSessionRequiredEncoded';

export type ChangeMemberRoleForbiddenResponse = ForbiddenEncoded | HumanSessionRequiredEncoded;

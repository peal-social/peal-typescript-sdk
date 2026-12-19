import { ForbiddenEncoded, forbiddenEncodedResponse } from './ForbiddenEncoded';
import {
  HumanSessionRequiredEncoded,
  humanSessionRequiredEncodedResponse,
} from './HumanSessionRequiredEncoded';

export type ConfigureXGuardrailForbiddenResponse = ForbiddenEncoded | HumanSessionRequiredEncoded;

import { ForbiddenEncoded, forbiddenEncodedResponse } from '../../../types/ForbiddenEncoded';
import {
  HumanSessionRequiredEncoded,
  humanSessionRequiredEncodedResponse,
} from '../../../types/HumanSessionRequiredEncoded';

export type ConfigureXGuardrailForbiddenResponse = ForbiddenEncoded | HumanSessionRequiredEncoded;

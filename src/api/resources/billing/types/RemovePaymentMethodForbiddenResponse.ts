import { ForbiddenEncoded, forbiddenEncodedResponse } from '../../../types/ForbiddenEncoded';
import {
  HumanSessionRequiredEncoded,
  humanSessionRequiredEncodedResponse,
} from '../../../types/HumanSessionRequiredEncoded';

export type RemovePaymentMethodForbiddenResponse = ForbiddenEncoded | HumanSessionRequiredEncoded;

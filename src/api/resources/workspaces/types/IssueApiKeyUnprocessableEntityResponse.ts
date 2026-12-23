import {
  ApiKeyAlreadyExistsEncoded,
  apiKeyAlreadyExistsEncodedResponse,
} from '../../../types/ApiKeyAlreadyExistsEncoded';
import {
  EmptyKeyScopesEncoded,
  emptyKeyScopesEncodedResponse,
} from '../../../types/EmptyKeyScopesEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type IssueApiKeyUnprocessableEntityResponse =
  | ApiKeyAlreadyExistsEncoded
  | EmptyKeyScopesEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

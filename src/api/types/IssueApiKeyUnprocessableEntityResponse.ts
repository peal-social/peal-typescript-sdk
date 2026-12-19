import {
  ApiKeyAlreadyExistsEncoded,
  apiKeyAlreadyExistsEncodedResponse,
} from './ApiKeyAlreadyExistsEncoded';
import { EmptyKeyScopesEncoded, emptyKeyScopesEncodedResponse } from './EmptyKeyScopesEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type IssueApiKeyUnprocessableEntityResponse =
  | ApiKeyAlreadyExistsEncoded
  | EmptyKeyScopesEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

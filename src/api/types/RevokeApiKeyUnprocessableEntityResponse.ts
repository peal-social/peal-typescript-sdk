import { ApiKeyNotFoundEncoded, apiKeyNotFoundEncodedResponse } from './ApiKeyNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type RevokeApiKeyUnprocessableEntityResponse =
  | ApiKeyNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

import {
  ApiKeyNotFoundEncoded,
  apiKeyNotFoundEncodedResponse,
} from '../../../types/ApiKeyNotFoundEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type RevokeApiKeyUnprocessableEntityResponse =
  | ApiKeyNotFoundEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

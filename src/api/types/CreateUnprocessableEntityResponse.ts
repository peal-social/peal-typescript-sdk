import {
  PostAlreadyExistsEncoded,
  postAlreadyExistsEncodedResponse,
} from './PostAlreadyExistsEncoded';
import { EmptyPostPartsEncoded, emptyPostPartsEncodedResponse } from './EmptyPostPartsEncoded';
import {
  EmptyPostTargetsEncoded,
  emptyPostTargetsEncodedResponse,
} from './EmptyPostTargetsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type CreateUnprocessableEntityResponse =
  | PostAlreadyExistsEncoded
  | EmptyPostPartsEncoded
  | EmptyPostTargetsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

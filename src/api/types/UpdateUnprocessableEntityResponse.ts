import { PostNotFoundEncoded, postNotFoundEncodedResponse } from './PostNotFoundEncoded';
import { PostNotEditableEncoded, postNotEditableEncodedResponse } from './PostNotEditableEncoded';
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

export type UpdateUnprocessableEntityResponse =
  | PostNotFoundEncoded
  | PostNotEditableEncoded
  | EmptyPostPartsEncoded
  | EmptyPostTargetsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

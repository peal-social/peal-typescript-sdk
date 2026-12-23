import {
  PostNotFoundEncoded,
  postNotFoundEncodedResponse,
} from '../../../types/PostNotFoundEncoded';
import {
  PostNotEditableEncoded,
  postNotEditableEncodedResponse,
} from '../../../types/PostNotEditableEncoded';
import {
  EmptyPostPartsEncoded,
  emptyPostPartsEncodedResponse,
} from '../../../types/EmptyPostPartsEncoded';
import {
  EmptyPostTargetsEncoded,
  emptyPostTargetsEncodedResponse,
} from '../../../types/EmptyPostTargetsEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type UpdateUnprocessableEntityResponse =
  | PostNotFoundEncoded
  | PostNotEditableEncoded
  | EmptyPostPartsEncoded
  | EmptyPostTargetsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

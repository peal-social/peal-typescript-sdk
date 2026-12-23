import {
  PostAlreadyExistsEncoded,
  postAlreadyExistsEncodedResponse,
} from '../../../types/PostAlreadyExistsEncoded';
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

export type CreateUnprocessableEntityResponse1 =
  | PostAlreadyExistsEncoded
  | EmptyPostPartsEncoded
  | EmptyPostTargetsEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

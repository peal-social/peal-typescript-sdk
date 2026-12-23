import {
  PostNotFoundEncoded,
  postNotFoundEncodedResponse,
} from '../../../types/PostNotFoundEncoded';
import {
  PostNotEditableEncoded,
  postNotEditableEncodedResponse,
} from '../../../types/PostNotEditableEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type SubmitForReviewUnprocessableEntityResponse =
  | PostNotFoundEncoded
  | PostNotEditableEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

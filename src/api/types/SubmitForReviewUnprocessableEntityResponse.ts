import { PostNotFoundEncoded, postNotFoundEncodedResponse } from './PostNotFoundEncoded';
import { PostNotEditableEncoded, postNotEditableEncodedResponse } from './PostNotEditableEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type SubmitForReviewUnprocessableEntityResponse =
  | PostNotFoundEncoded
  | PostNotEditableEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

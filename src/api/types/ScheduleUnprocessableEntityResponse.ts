import { PostNotFoundEncoded, postNotFoundEncodedResponse } from './PostNotFoundEncoded';
import {
  PostCannotScheduleEncoded,
  postCannotScheduleEncodedResponse,
} from './PostCannotScheduleEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from './ConsistencyTimeoutEncoded';
import { CommandIdReusedEncoded, commandIdReusedEncodedResponse } from './CommandIdReusedEncoded';

export type ScheduleUnprocessableEntityResponse =
  | PostNotFoundEncoded
  | PostCannotScheduleEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

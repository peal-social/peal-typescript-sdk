import {
  PostNotFoundEncoded,
  postNotFoundEncodedResponse,
} from '../../../types/PostNotFoundEncoded';
import {
  PostCannotScheduleEncoded,
  postCannotScheduleEncodedResponse,
} from '../../../types/PostCannotScheduleEncoded';
import {
  ConsistencyTimeoutEncoded,
  consistencyTimeoutEncodedResponse,
} from '../../../types/ConsistencyTimeoutEncoded';
import {
  CommandIdReusedEncoded,
  commandIdReusedEncodedResponse,
} from '../../../types/CommandIdReusedEncoded';

export type ScheduleUnprocessableEntityResponse =
  | PostNotFoundEncoded
  | PostCannotScheduleEncoded
  | ConsistencyTimeoutEncoded
  | CommandIdReusedEncoded;

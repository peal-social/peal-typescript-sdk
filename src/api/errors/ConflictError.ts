import { PealError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ApiConflictErrorEncoded } from '../types/ApiConflictErrorEncoded';

export class ConflictError extends PealError {
  public declare readonly body: ApiConflictErrorEncoded;

  constructor(body: ApiConflictErrorEncoded, rawResponse?: RawResponse) {
    super({ message: 'ConflictError', statusCode: 409, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'ConflictError';
  }
}

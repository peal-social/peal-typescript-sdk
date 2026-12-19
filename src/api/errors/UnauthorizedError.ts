import { PealError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { NotSignedInEncoded } from '../types/NotSignedInEncoded';

export class UnauthorizedError extends PealError {
  public declare readonly body: NotSignedInEncoded;

  constructor(body: NotSignedInEncoded, rawResponse?: RawResponse) {
    super({ message: 'UnauthorizedError', statusCode: 401, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'UnauthorizedError';
  }
}

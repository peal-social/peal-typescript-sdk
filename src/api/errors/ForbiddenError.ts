import { PealError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ForbiddenEncoded } from '../types/ForbiddenEncoded';

export class ForbiddenError extends PealError {
  public declare readonly body: ForbiddenEncoded;

  constructor(body: ForbiddenEncoded, rawResponse?: RawResponse) {
    super({ message: 'ForbiddenError', statusCode: 403, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'ForbiddenError';
  }
}

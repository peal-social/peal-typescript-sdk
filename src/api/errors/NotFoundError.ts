import { PealError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ApiNotFoundErrorEncoded } from '../types/ApiNotFoundErrorEncoded';

export class NotFoundError extends PealError {
  public declare readonly body: ApiNotFoundErrorEncoded;

  constructor(body: ApiNotFoundErrorEncoded, rawResponse?: RawResponse) {
    super({ message: 'NotFoundError', statusCode: 404, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'NotFoundError';
  }
}

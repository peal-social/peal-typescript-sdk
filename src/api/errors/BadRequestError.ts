import { PealError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ApiBadRequestErrorEncoded } from '../types/ApiBadRequestErrorEncoded';

export class BadRequestError extends PealError {
  public declare readonly body: ApiBadRequestErrorEncoded;

  constructor(body: ApiBadRequestErrorEncoded, rawResponse?: RawResponse) {
    super({ message: 'BadRequestError', statusCode: 400, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'BadRequestError';
  }
}

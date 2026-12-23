import { PealError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ApiServiceUnavailableErrorEncoded } from '../types/ApiServiceUnavailableErrorEncoded';

export class ServiceUnavailableError extends PealError {
  public declare readonly body: ApiServiceUnavailableErrorEncoded;

  constructor(body: ApiServiceUnavailableErrorEncoded, rawResponse?: RawResponse) {
    super({ message: 'ServiceUnavailableError', statusCode: 503, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'ServiceUnavailableError';
  }
}

import { PealError } from '../../http/errors/throwable-error';
import { RawResponse } from '../../http/utils/fetcher';
import { ConsistencyTimeoutEncoded } from '../types/ConsistencyTimeoutEncoded';

export class UnprocessableEntityError extends PealError {
  public declare readonly body: ConsistencyTimeoutEncoded;

  constructor(body: ConsistencyTimeoutEncoded, rawResponse?: RawResponse) {
    super({ message: 'UnprocessableEntityError', statusCode: 422, body, rawResponse });
    Object.setPrototypeOf(this, new.target.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    this.name = 'UnprocessableEntityError';
  }
}

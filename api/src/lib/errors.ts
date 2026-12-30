/** An error that maps directly to an HTTP response. */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly code: string = 'error',
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export const unauthorized = (message = 'Unauthorized') => new HttpError(401, message, 'unauthorized');
export const notFound = (message = 'Not found') => new HttpError(404, message, 'not_found');

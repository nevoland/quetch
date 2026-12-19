import type { Query } from "../types/Query";

/**
 * Error to be thrown in case there is an issue with the query call. Only instances of this error will be caught by the `retry()` middleware.
 */
export class RequestError extends Error {
  status: number;
  query?: Query<any>;
  request?: Request;
  response?: Response;

  constructor(
    message: string,
    status: number,
    query?: Query<any>,
    request?: Request,
    response?: Response,
  ) {
    super(message);
    this.status = status;
    this.query = query;
    this.request = request;
    this.response = response;
  }
}

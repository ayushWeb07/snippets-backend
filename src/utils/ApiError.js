// custom API error class
class ApiError extends Error {
  constructor(message = "Something went wrong", statusCode = 500, errors = []) {
    super(message);

    this.statusCode = statusCode;
    this.errors = errors;
    this.isSuccess = false;

    Error.captureStackTrace(this, this.constructor);
  }
}

export { ApiError };

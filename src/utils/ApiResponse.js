// custom API response class
class ApiResponse {
  constructor(message = "Something went wrong", statusCode = 500, data) {
    this.message = message;
    this.statusCode = statusCode;
    this.isSuccess = statusCode < 400;
    this.data = data;
  }
}

export { ApiResponse };

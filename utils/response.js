class MYResponse {
  constructor(code, message, data) {
    this.message = message;
    this.code = code;
    this.data = data;
  }

  get_response() {
    return {
      code: this.code,
      message: this.message,
      data: this.data,
    };
  }
}

module.exports = MYResponse;

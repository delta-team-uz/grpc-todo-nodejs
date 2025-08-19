var grpc = require("@grpc/grpc-js");

const status = {
    BAD_REQUEST: grpc.status.INVALID_ARGUMENT, // 400 - Bad request
    FORBIDDEN: grpc.status.PERMISSION_DENIED, // 403 - Forbidden
    NOT_FOUND: grpc.status.NOT_FOUND, // 404 - Not Found
    INTERNAL: grpc.status.INTERNAL, // 500 - Internal server error
    NO_DOCUMENT:  Error("no document"),
}

module.exports = status;

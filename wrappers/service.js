const grpc = require("@grpc/grpc-js");
const Logger = require("../config/logger");
const {NO_DOCUMENT} = require("../config/status");

const CatchWrapService = (namespace, fn) => {
    return async (call, callback) => {
        Logger.info(
            `${namespace}: requested - ${JSON.stringify(call.request)}`
        );
        try {
            const resp = await fn(call.request);
            Logger.info(`${namespace}: succeeded`);
            callback(null, resp);
        } catch (error) {
            Logger.error(`${namespace}: failed with error: ${error.message}`);
            let code = grpc.status.INTERNAL
            if (error.message==NO_DOCUMENT.message) {
                code = grpc.status.NOT_FOUND
            }
            callback({
                code: code,
                message: error.message
            });
        }
    };
};

module.exports = CatchWrapService;

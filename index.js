require('dotenv').config({ path: '/app/.env' })
const grpc = require("@grpc/grpc-js")
const protoLoader = require("@grpc/proto-loader")
const mongoose = require("mongoose")
const logger = require("./config/logger.js")
const cfg = require("./config")
const todoService = require("./services/todo.js")

const PROTO_URL = __dirname + "/protos/todo_service.proto"
const packageDefinition = protoLoader.loadSync(PROTO_URL, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true,
})
const todoProto = grpc.loadPackageDefinition(packageDefinition).todo_service


function main() {
    logger.info("Main function is running")

    // Connecting to database
    let mongoDBUrl;
    if (cfg.mongoUser && cfg.mongoPassword) {
        mongoDBUrl = "mongodb://" + cfg.mongoUser + ":" + cfg.mongoPassword + "@" + cfg.mongoHost + ":" + cfg.mongoPort + "/" + cfg.mongoDatabase;
    } else {
        mongoDBUrl = "mongodb://" + cfg.mongoHost + ":" + cfg.mongoPort + "/" + cfg.mongoDatabase;
    }
    // let mongoDBUrl =
    //     "mongodb://localhost:27017/todo_service"

    mongoose.connect(
        mongoDBUrl,
        {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            autoIndex: true,
        }
    ).then(()=>console.log('connected'))
    .catch(e=>console.log(e));
    mongoose.connection.once("open", function () {
        logger.info("Connected to the databasee")
    })
    var server = new grpc.Server({
        'grpc.keepalive_time_ms': 60 * 1000,
        'grpc.keepalive_timeout_ms': 5 * 1000,
        'grpc.keepalive_permit_without_calls': 1,
        });

    server.addService(
        todoProto.TodoService.service,
        require("./services/todo.js")
    )
    server.bindAsync("0.0.0.0:" + cfg.RPCPort, grpc.ServerCredentials.createInsecure(), () => {
		server.start();
	});
    logger.info("grpc server is running at %s", cfg.RPCPort)
}

main()
var grpc = require("@grpc/grpc-js");
var protoLoader = require("@grpc/proto-loader")
const cfg = require("../../config")
const log = require("../../config/logger")
let grpcClientPool={}
const connOpts={
	// Send keepalive pings every 10 seconds, default is 2 hours.
	// 'grpc.keepalive_time_ms': 60 * 1000,
	// Keepalive ping timeout after 5 seconds, default is 20 seconds.
	// 'grpc.keepalive_timeout_ms': 5 * 1000,
	// Allow keepalive pings when there are no gRPC calls.
	// 'grpc.keepalive_permit_without_calls': 1,
    // disable channels tracing
    'grpc.enable_channelz':0,
    'grpc.max_send_message_length': 100 * 1024 * 1024,
    'grpc.max_receive_message_length': 100 * 1024 * 1024
}

// connect to grpc server
// create a client for the server
// example: notificationService.sendNotification({})

const notficationPool = function(){
    if (grpcClientPool["notificationService"]){
        return grpcClientPool["notificationService"]
    }else{
        const PROTO_PATH = __dirname + "/../../protos/notification_service.proto"
        const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
            keepCase: true,
            longs: String,
            enums: String,
            defaults: true,
            oneofs: true,
        });
        const NotificationProto = grpc.loadPackageDefinition(packageDefinition).genproto;
    
        grpcClientPool["notificationService"] = new NotificationProto.NotificationService(
            cfg.notifiactionServiceHost + ":" +cfg.notificationServicePort,
            grpc.credentials.createInsecure(),
            connOpts
        );
        return grpcClientPool["notificationService"]
    }
}

// call the method from notficationService
let SendNotification = async (req) => {
    return new Promise((resolve, reject) => {
        const client = notficationPool()
        client.sendNotification(req, (err, res) => {
            if (err) {
                log.error(err)
                if (err.metadata?.code == 14) {
                    client.close();
                    deleteFromPool("notificationService");
                  }
                reject(err)
            }else{
                resolve(res)
            }
        })
    })
}

const deleteFromPool=function(serviceName){
    grpcClientPool[serviceName]=undefined
}

module.exports = {
    SendNotification
}
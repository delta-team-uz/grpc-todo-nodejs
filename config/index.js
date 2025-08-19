const config = {
  environment: getConf("NODE_ENV", "dev"),
  mongoHost: getConf("MONGO_HOST", "localhost"),
  mongoPort: getConf("MONGO_PORT", "27017"),
  mongoUser: getConf("MONGO_USER", ""),
  mongoPassword: getConf("MONGO_PASSWORD", ""),
  mongoDatabase: getConf("MONGO_DATABASE", "todo_service"),
  notificationServiceHost: getConf("NOTIFICATION_SERVICE_HOST", "localhost"),
  notificationServicePort: getConf("NOTIFICATION_SERVICE_PORT", "50051"),

  RPCPort: getConf("RPC_PORT", 6060),

};

function getConf(name, def = "") {
  if (process.env[name]) {
    return process.env[name];
  }
  return def;
}

module.exports = config;

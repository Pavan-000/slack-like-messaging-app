require('dotenv').config();
const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');
const { connectRedis } = require('./config/redis');
const socketServer = require('./sockets/socket');

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB(process.env.MONGO_URI);
  const redisClient = await connectRedis(process.env.REDIS_URL);

  const server = http.createServer(app);
  socketServer.init(server, redisClient);

  server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}

start().catch(err => {
  console.error('Failed to start', err);
  process.exit(1);
});
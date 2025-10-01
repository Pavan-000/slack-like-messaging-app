const { createClient } = require('redis');

let redisClient;

async function connectRedis(url) {
  redisClient = createClient({ url });
  redisClient.on('error', (err) => console.error('Redis Client Error', err));
  await redisClient.connect();
  console.log('Redis connected');
  return redisClient;
}

function getRedis() {
  if (!redisClient) throw new Error('Redis not connected');
  return redisClient;
}

module.exports = { connectRedis, getRedis };
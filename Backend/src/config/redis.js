const { createClient } = require("redis");
require("dotenv").config();

const redisClient = createClient({
    username: "default",
    password: process.env.REDIS_PASSWORD,

    socket: {
        host: 'string-peanut-festooned-37554.db.redis.io',
        port: 13026
    }
});

redisClient.on("error", (err) => {
    console.log("Redis Client Error", err);
});

redisClient.on("connect", () => {
    console.log("Redis Client Connected");
});

async function connectRedis() {
    await redisClient.connect();
    console.log("Connected to Redis Cloud");
}

async function connectRedis() {
    await redisClient.connect();

    console.log("Connected to Redis Cloud");

    await redisClient.set("test", "hello");

    const value = await redisClient.get("test");

    console.log("Redis test value:", value);
}

module.exports = {
    redisClient,
    connectRedis
};
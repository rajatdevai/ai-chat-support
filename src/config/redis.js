import Redis from "ioredis";
export const redisClient = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: null
});
redisClient.on("error", (err) => console.log(err))
redisClient.on("connect", () => console.log("Redis Connected"))    

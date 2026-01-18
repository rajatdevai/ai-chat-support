import Redis from "ioredis";
export const redisClient=new Redis({
    url:process.env.REDIS_URL
})
redisClient.on("error",(err)=>console.log(err))
redisClient.on("connect",()=>console.log("Redis Connected"))    

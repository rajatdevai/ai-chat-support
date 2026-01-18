import {queue as aiQueue} from "bullmq" 
import {redisClient} from "../config/redis" 

export const aiQueue = new aiQueue("ai",{
    connection:redisClient
})

aiQueue.process(async(job)=>{
    console.log("Processing job",job.data)
})
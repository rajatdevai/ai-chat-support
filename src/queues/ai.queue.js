import { Queue } from "bullmq";
import { redisClient } from "../config/redis.js";

// Create and export the queue instance
// We don't utilize .process() here; that belongs in the worker.
export const aiQueue = new Queue("ai", {
    connection: redisClient,
    skipConfigValidation: true
});

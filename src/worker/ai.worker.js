import "dotenv/config";
import { Worker } from "bullmq";
import { redisClient } from "../config/redis.js";
import { streamAIResponse } from "../services/openai.services.js";

// Create and export the worker instance
// This worker listens for jobs in the 'ai' queue and processes them
export const aiWorker = new Worker("ai", async (job) => {
    console.log("Processing job", job.data);
    try {
        const { roomId, text, senderId } = job.data;
        // Pass the message to the OpenAI service for processing and streaming
        await streamAIResponse(roomId, text);
    } catch (err) {
        console.error("Job failed", err);
    }
}, {
    connection: redisClient,
    skipConfigValidation: true
});
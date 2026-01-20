import OpenAI from "openai";
import Message from "../models/Message.js";
import { getIO } from "../socket/index.js";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

export const streamAIResponse = async (roomId, userMessage) => {
    try {
        const stream = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "user",
                    content: userMessage
                }
            ],
            stream: true
        });

        let fullResponse = "";
        const io = getIO(); // Get the initialized IO instance

        for await (const chunk of stream) {
            const chunkContent = chunk.choices[0]?.delta?.content || "";
            if (chunkContent) {
                fullResponse += chunkContent;
                io.to(roomId).emit("ai_typing", chunkContent);
            }
        }

        await Message.create({
            roomId,
            senderId: "AI",
            text: fullResponse,
            isAI: true
        });

        io.to(roomId).emit("ai_message_complete", {
            roomId,
            senderId: "AI",
            text: fullResponse,
            isAI: true
        });

    } catch (error) {
        console.error("Error in AI stream:", error);
    }
};
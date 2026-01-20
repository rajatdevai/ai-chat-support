import chatHandlers from "./chat.handlers.js";

let io;

export const getIO = () => {
    if (!io) {
        throw new Error("Socket.io not initialized!");
    }
    return io;
};

const setupSocket = (socketIo) => {
    io = socketIo;
    io.on("connection", (socket) => {
        console.log("Client connected", socket.id);

        socket.on("disconnect", () => {
            console.log("Client disconnected", socket.id);
        });

        socket.on("chat", (data) => {
            chatHandlers.handleChat(socket, data);
        });

        // Initialize other handlers
        chatHandlers(io, socket);
    });
};

export default setupSocket;
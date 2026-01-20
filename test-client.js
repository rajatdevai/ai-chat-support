import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:5000";
const ROOM_ID = "test-room-123";

const socket = io(SOCKET_URL);

console.log("Connecting to server...");

socket.on("connect", () => {
    console.log("Connected with ID:", socket.id);

    // 1. Join a room
    console.log(`Joining room: ${ROOM_ID}`);
    socket.emit("join_room", ROOM_ID);

    // 2. Send a message after a short delay
    setTimeout(() => {
        console.log("Sending message to AI...");
        socket.emit("send_message", {
            roomId: ROOM_ID,
            senderId: "user-test",
            text: "Hello, tell me a short joke about programming."
        });
    }, 1000);
});

// Listen for AI typing events (streaming)
socket.on("ai_typing", (chunk) => {
    process.stdout.write(chunk); // Print without newline to look like streaming
});

// Listen for completion
socket.on("ai_message_complete", (data) => {
    console.log("\n\n--- AI Response Complete ---");
    console.log("Full Message:", data.text);
    socket.disconnect();
});

socket.on("disconnect", () => {
    console.log("Disconnected");
});

socket.on("connect_error", (err) => {
    console.error("Connection Error:", err.message);
});


import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import app from "./app.js";
import DBConnect from "./config/mongo.js";
import "./config/redis.js";
import setupSocket from "./socket/index.js";

dotenv.config();

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

setupSocket(io);

DBConnect();

server.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

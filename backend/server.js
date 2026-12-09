import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from "dotenv";
dotenv.config();

import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin:process.env.CLIENT_URL,
        credentials: true
    }
});

io.use(socketAuth);

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});

async function startServer() {
    try {
        await connectDB();

        server.on("error", (error) => {
            console.error("SERVER ERROR:", error.code, error.message);
        });

        server.listen(PORT, "0.0.0.0", () => {
           console.log(`Server running on port: ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exitCode = 1;
    }
}

startServer();
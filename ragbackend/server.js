
import "dotenv/config";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRoutes.js";

const app = express();

// CORS Configuration
app.use(cors({
    origin: "http://localhost:5173"
}));

// Body Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/documents", documentRoutes);

// Default Route
app.get("/", (req, res) => {
    res.send("RAG Backend is Running!");
});

// Server Configuration
const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database Connection Failed:", error);
        process.exit(1);
    });

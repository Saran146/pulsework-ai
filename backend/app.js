
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://pulsework-ai-lac.vercel.app"
];

// CORS configuration
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

// Read JSON data
app.use(express.json());

// Read cookies
app.use(cookieParser());

// Security headers
app.use(helmet());

// AI API routes
app.use("/api/ai", aiRouter);

// Student API routes
app.use("/api/students", studentRouter);

app.get("/api/student", (req, res) => {
    res.json({
        message: "student api"
    });
});

// Error handler
app.use(errorHandler);

export default app;

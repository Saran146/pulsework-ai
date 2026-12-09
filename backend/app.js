
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";

const app = express();

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

// Read JSON data
app.use(express.json());

app.use("/api/ai",aiRouter);

// Read cookies
app.use(cookieParser());

// Security headers
app.use(helmet());

// Student API routes
app.use("/api/students", studentRouter);

app.get("/api/student",(req,res)=>{
    res.json({
        "message":"student api"
    })
});

// Error handler
app.use(errorHandler);

export default app;

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB connect
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://laracybersolveiq_new_user:Ie4JwXyzTp8jgVNT@cluster0.2i56ywe.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
mongoose
    .connect(MONGODB_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err.message));

// Routes
import itemsRouter from "./routes/items.js";
app.use("/api/items", itemsRouter);

app.get("/", (_req, res) => res.send("API is running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));

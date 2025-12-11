import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import courseRoutes from "./routes/courseRoutes.js";

dotenv.config();

const startServer = async () => {
  try {
    await connectDB();

    const app = express();
    app.use(cors());
    app.use(express.json());

    app.use("/api/courses", courseRoutes);

    app.listen(5000, () => console.log("Server running on port 5000"));
  } catch (err) {
    console.error(err);
  }
};

startServer();

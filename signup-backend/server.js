import express from "express";
import cors from "cors";
import dotenv from "dotenv";


import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

// parse JSON body
app.use(express.json());

// allow your Vite frontend to call this API
app.use(
  cors({
    origin: "http://localhost:5173", // 
    credentials: true,
  })
);

// routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// test route
app.get("/", (req, res) => {
  res.send("Auth API with MySQL is running 🚀");
});



app.get("/test", (req, res) => {
  res.send("Test route is working!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

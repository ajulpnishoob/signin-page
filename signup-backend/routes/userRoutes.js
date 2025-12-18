import express from "express";
import pool from "../db.js";

const router = express.Router();

// GET /api/users
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id, fullName, email FROM users"
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

import express from "express";
import Course from "../models/Course.js";

const router = express.Router();

// ------------------------
// GET /api/courses?category=&level=
// ------------------------
router.get("/", async (req, res) => {
  const { category, level } = req.query;

  let filter = {};

  if (category) filter.category = category;
  if (level) filter.level = level;

  try {
    const courses = await Course.find(filter);
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ------------------------
// POST /api/courses
// ------------------------
router.post("/", async (req, res) => {
  try {
    const { title, category, level } = req.body;

    if (!title || !category || !level) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const newCourse = new Course({
      title,
      category,
      level,
    });

    await newCourse.save();

    res.status(201).json(newCourse);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

export default router;

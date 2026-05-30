import express from "express";
import Department from "../models/Department.model.js";

const router = express.Router();

// CREATE department
router.post("/", async (req, res) => {
  try {
    const department = await Department.create(req.body);
    res.status(201).json(department);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET all departments
router.get("/", async (req, res) => {
  const departments = await Department.find();
  res.json(departments);
});

export default router;

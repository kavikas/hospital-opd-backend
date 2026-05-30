import express from "express";
import { getDashboardStats, getAllDoctors, getAllPatients, getAllAppointments, addDoctor } from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/stats", getDashboardStats);
router.get("/doctors", getAllDoctors);
router.get("/patients", getAllPatients);
router.get("/appointments", getAllAppointments);
router.post("/doctors", addDoctor);

export default router;

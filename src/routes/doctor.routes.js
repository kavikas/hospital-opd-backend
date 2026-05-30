import express from "express";
import { getDoctorQueue, getCompletedAppointments, updateAppointmentStatus, getDoctorProfile } from "../controllers/doctor.controller.js";

const router = express.Router();

router.get("/:doctorId/profile", getDoctorProfile);
router.get("/:doctorId/queue", getDoctorQueue);
router.get("/:doctorId/completed", getCompletedAppointments);
router.put("/appointment/:appointmentId", updateAppointmentStatus);

export default router;
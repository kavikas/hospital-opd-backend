import express from "express";
import { bookAppointment, getPatientHistory, getQueueData, createOrUpdateProfile, getProfile } from "../controllers/patient.controller.js";

const router = express.Router();

router.post("/profile", createOrUpdateProfile);
router.get("/profile/:userId", getProfile);
router.post("/book", bookAppointment);
router.get("/history/:userId", getPatientHistory);
router.get("/queue", getQueueData);

export default router;

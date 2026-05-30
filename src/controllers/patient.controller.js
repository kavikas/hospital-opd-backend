import { bookOPD } from "../services/opd.service.js";
import Appointment from "../models/Appointment.model.js";
import Patient from "../models/Patient.model.js";

export const createOrUpdateProfile = async (req, res) => {
  try {
    const { userId, name, age, gender, phone, address } = req.body;
    let patient = await Patient.findOne({ userId });

    if (patient) {
      patient.name = name;
      patient.age = age;
      patient.gender = gender;
      patient.phone = phone;
      patient.address = address;
      await patient.save();
    } else {
      patient = await Patient.create({ userId, name, age, gender, phone, address });
    }

    res.status(200).json({ message: "Profile saved successfully", patient });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const patient = await Patient.findOne({ userId }).populate("userId", "email role");
    if (!patient) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.status(200).json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const bookAppointment = async (req, res) => {
  try {
    const appointment = await bookOPD(req.body);

    // Emit socket event for real-time update
    const io = req.app.get("io");
    if (io) {
      io.emit("new_appointment", appointment);
    }

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getPatientHistory = async (req, res) => {
  try {
    // We expect the frontend to pass the Patient document's _id (not User _id) or handle it accordingly
    const { userId } = req.params;
    
    // Check if the passed ID is a User ID or Patient ID. For simplicity, we assume frontend passes Patient ID here.
    // If we want it to work with User ID:
    const patientProfile = await Patient.findOne({ userId: userId });
    const queryId = patientProfile ? patientProfile._id : userId;

    const history = await Appointment.find({ patient: queryId }).populate("doctor department").sort({ createdAt: -1 });
    res.status(200).json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getQueueData = async (req, res) => {
  try {
    // Just returning all waiting appointments today for simplicity
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const queueData = await Appointment.find({
      status: { $in: ["WAITING", "IN_PROGRESS"] },
      appointmentDate: { $gte: today }
    }).populate("doctor department").sort({ tokenNumber: 1 });

    res.status(200).json(queueData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

import Doctor from "../models/Doctor.model.js";
import Department from "../models/Department.model.js";
import Appointment from "../models/Appointment.model.js";
import Patient from "../models/Patient.model.js";
import User from "../models/User.model.js";
import bcrypt from "bcryptjs";

export const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const activeDoctorsCount = await Doctor.countDocuments({ isActive: true });
    
    // total appointments today
    const patientsToday = await Appointment.countDocuments({
      appointmentDate: { $gte: today }
    });

    const consultationsDone = await Appointment.countDocuments({
      appointmentDate: { $gte: today },
      status: "COMPLETED"
    });

    // Mock revenue
    const totalRevenue = patientsToday * 1000;

    res.json({
      totalRevenue: `₹${totalRevenue}`,
      patientsToday,
      consultationsDone,
      activeDoctorsCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate("department");
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().populate("doctor department").sort({ appointmentDate: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addDoctor = async (req, res) => {
  try {
    const { name, email, password, departmentId, dailyLimit } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already in use" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "Doctor"
    });

    const newDoctor = await Doctor.create({
      userId: newUser._id,
      name,
      department: departmentId,
      dailyLimit: dailyLimit || 20
    });

    res.status(201).json({ message: "Doctor added successfully", doctor: newDoctor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
